---
title: "Batch processing partitioned Kafka topics with Spark"
date: "2018-02-03"
categories: ["Scala"]
summary: "A Scala example reads a range of Kafka offsets and uses browsing activity to find the most popular product in each category."
---

We often pair Kafka and Spark to process a stream of web activity, server metrics or sensor readings. But what if you want to run a batch job over events the producer has already sent?

![Spark Kafka](/images/posts/img.jpg)

##### Why read batches from Kafka?
Reading historical data from a warehouse can take a large part of a batch job’s runtime, even when HBase regions or Elasticsearch shards let you read in parallel.

Using [Kafka as a storage system](https://kafka.apache.org/intro#kafka_storage) gave us another way to process the events we were already collecting.

A consumer can replay retained messages from the beginning or read a specific range of offsets. The topic’s retention settings determine how much history is available.

##### Processing partitions with Spark
Spark can process data from several Kafka partitions in parallel. How you distribute events across partitions matters because some partitions can have more work than others.

The [Spark and Kafka integration](https://spark.apache.org/docs/latest/streaming-kafka-0-10-integration.html) used here offers two ways to read messages.
* `KafkaUtils.createDirectStream` for streaming
* `KafkaUtils.createRDD` for batch processing

I used `KafkaUtils.createRDD` for this example.

##### Example application
Imagine a customer browsing an online store. A page view could include an IP address and browser details, but this example only needs the customer, product, category and timestamp.

```javascript
{
	"customer": "cus01",
	"product": "PD0021",
	"category": "PD0021",
	"ts": "1516978415"
}
```

##### Prerequisites
The example uses the following software, installed locally or on remote machines.
* Apache Kafka 0.11
* Hadoop 2.8.1
* Spark distribution 2.1.1

My earlier [CSV import example](/blogs/2017-09-24-import-data-from-csv-files-to-hbase-using-spark) covers the local Hadoop and Spark setup.

##### What the Spark job does
* Reads the partition and offset information for the Kafka topics.
* Loads the events into a DataFrame.
* Finds the most popular product in each category based on browsing activity.

The [source and instructions](https://github.com/scriperdj/kafka_batch_processing_using_spark_sample) are on GitHub. If you’re new to Spark, the [quick start](https://spark.apache.org/docs/latest/quick-start.html) covers the basics.
