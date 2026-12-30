---
title: "Why we chose Dask for streaming model inference"
date: "2021-06-05"
category: "Spark"
summary: "How Graphkit and Dask helped a team scale from about 600 models to thousands on the same 24-core cluster."
---

It’s been a while since I wrote here, but this project finally got me back to the keyboard. Dask has a [comparison with Spark](https://docs.dask.org/en/latest/spark.html) in its documentation. What I want to share is how both frameworks worked for one particular problem at Quartic.ai.

![spark_dask](/images/posts/spark_dask.jpg)

##### Where Spark worked well
We used Apache Spark for ingestion, ETL and model scoring across batch and streaming workloads. Once we had the data in distributed DataFrames and RDDs, Spark gave us plenty of ways to work with it. Getting the right data together for each model was the hard part.

![Dataengineers assemble](/images/posts/avengers.jpg)

Our IoT sensors produced data at high frequency. [Conor Murphy’s article](https://databricks.com/blog/2020/05/19/manage-and-scale-machine-learning-models-for-iot-devices.html) describes training and deploying models at scale. Our challenge was that one sensor could feed several models, and one model’s prediction could become an input to several others. Should we partition Kafka events by device, by model or by something else? Each choice affected how evenly the work was distributed.

##### Where we hit a limit

After building the pipelines for cleaning and denormalizing the data, we could serve about 600 models on our 24-core cluster while keeping the batch interval at 30 seconds.

Users could also write custom code that produced features for several models. We needed to resolve these dependencies on the fly. We tried connecting multiple pipelines and feeding results back into earlier stages, but that used up resources we could barely spare.

![pipeline](/images/posts/influx_pipeline.png)

##### Thinking small

What if we could describe the dependencies ourselves and avoid repeating work? Spark builds a directed acyclic graph (DAG) before executing a job, but we couldn’t find a high-level interface that gave us the control we wanted. We’d used a small Python library called [Graphkit](https://github.com/yahoo/graphkit) before, so we tried it.

![graphkit](/images/posts/graphkit.png)

Graphkit solved the dependency problem in our prototype. The next question was how to run that graph across the cluster.

##### A teammate suggested Dask

I’d mostly associated Dask with pandas DataFrames. Then a teammate pointed me to the [Delayed API](https://docs.dask.org/en/latest/delayed.html). We could describe our tasks and their dependencies, then distribute the work across the cluster.

![dask_graph](/images/posts/dask_graph.png)

With Graphkit and Dask together, we served thousands of models on the same 24-core cluster and resolved dependencies dynamically. Watching thousands of nodes in the graph finish in a few seconds was a beautiful sight.

##### Conclusion

At a startup, it’s tempting to reach for the tool you already know. We kept trying to fit this problem into a familiar pipeline. The breakthrough came when we started thinking about which calculations depended on each other. That’s where Dask worked particularly well for us.
