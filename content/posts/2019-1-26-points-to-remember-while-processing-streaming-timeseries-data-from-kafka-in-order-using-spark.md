---
title: "Keeping time-series events in order with Kafka and Spark"
date: "2019-01-26"
category: "Spark"
summary: "Five lessons from processing clickstreams in order, covering partition keys, batch size, shuffles, backpressure and saved offsets."
---

I almost skipped this post because the topic felt basic. Then colleagues kept asking the same questions, and I remembered the mistakes I’d made when trying to keep events in order.

![Kafka Stream](/images/posts/kafka_stream.jpg)

In [an earlier post](/blogs/2018-02-03-batch-processing-of-multi-partitioned-kafka-topics-using-spark-with-example), I used Kafka as a source for Spark batch jobs. This time I wanted to preserve the order of events as they arrived.

> This example assumes the source produces events in the right order for each key. Handling events that arrive out of order is a separate problem. See Spark’s [Structured Streaming guide](https://spark.apache.org/docs/2.2.0/structured-streaming-programming-guide.html#programming-model) for background.

##### About the sample application

I built a [sample application](https://github.com/scriperdj/stream_timeseries_data_in_order_using_kafka_spark) that processes browser events such as page views and clicks. The repository includes instructions for running it. The events use [Avro](https://avro.apache.org/).

##### 1. Choose the right partition key

Kafka keeps a separate log for each partition. Start by asking which events need to stay in order.

In this example, each user’s clicks and page views must stay in sequence, so I chose `user_id` as the key. With a fixed partition count, the default partitioner sends events with the same key to the same partition. A custom partitioner can change that mapping.

In the four-partition example below, each partition holds a subset of users. If two sources write events for the same user at different times, their write order can differ from the order in which the events occurred.

![Partitions](/images/posts/partitions.png)

##### 2. Match the partition count to the available executors

More partitions can increase throughput, but Spark also has to schedule the work. This [guide to choosing a partition count](https://www.confluent.io/blog/how-choose-number-topics-partitions-kafka-cluster) helped me weigh the trade-offs.

In the example below, the topic had 900 partitions. Spark created 900 tasks for the batch and distributed them across the available executors. Scheduling that many tasks added latency.

![spark_tasks](/images/posts/tasks.png)

My sample application processed a batch of 12,000 records faster with eight partitions than with 900.

_Plan for growth carefully. In this setup, reducing the partition count meant creating a new topic._

##### 3. Watch for operations that shuffle data

Sorting a DataFrame [by column](https://spark.apache.org/docs/1.6.1/api/java/org/apache/spark/sql/DataFrame.html#sort) or calling [sortBy](https://spark.apache.org/docs/2.1.1/api/java/org/apache/spark/rdd/RDD.html#sortBy) on an RDD can move records between partitions and change their order.

The [`repartitionAndSortWithinPartitions`](https://spark.apache.org/docs/1.2.0/api/java/org/apache/spark/rdd/OrderedRDDFunctions.html#repartitionAndSortWithinPartitions) method accepts a custom partitioner. This [secondary sorting example](http://codingjunkie.net/spark-secondary-sort/) shows how to combine partitioning and sorting.

##### 4. Limit message volume and tune the batch interval

A sudden burst of messages can push a batch beyond the executors’ available memory. I used [backpressure and a rate limit per partition](https://spark.apache.org/docs/latest/configuration.html#spark-streaming) to control the volume.

```bash
$ spark-submit --conf spark.streaming.backpressure.enabled=true --conf spark.streaming.kafka.maxRatePerPartition=5000 --executor-cores 4 --num-executors 4 --class me.sathish.example.spark.SortedStreamProcessor --master yarn kafka_stream_processing_sorted_order_2.11-1.0.jar config.yml
```

Use the average processing time of the first few batches as a starting point for the [batch interval](https://spark.apache.org/docs/latest/streaming-programming-guide.html#setting-the-right-batch-interval). If new batches queue up faster than the application can process them, latency grows.

##### 5. Save offsets and use them on restart

A long-running streaming job may need to stop for an upgrade or recover from a failure. Plan for a [graceful shutdown](https://stackoverflow.com/questions/45688897/spark-streaming-graceful-shutdown) and restart from saved offsets. Spark’s documentation describes [three ways to store offsets](https://spark.apache.org/docs/2.3.1/streaming-kafka-0-10-integration.html#storing-offsets).

I prefer keeping offsets in an external store. That way I can change the application code independently and adjust offsets during recovery.

The question I keep coming back to is simple. Which events must stay together, and what could move them apart?
