---
title: "Importing CSV files into HBase with Spark"
date: "2017-09-24"
categories: ["Java"]
summary: "A Java example for mapping CSV columns to HBase rows, submitting a Spark job and checking worker logs in YARN."
---

Most of the Spark examples I found were in Scala. The Java examples were scattered across the Spark distribution and a handful of posts using older APIs. Here’s the Java example I wanted when I started working with Spark 2.1.

I wrote the importer to handle different CSV schemas. It maps the data to an existing HBase table without transforming the values. The [project README](https://github.com/scriperdj/import-csv-to-hbase-spark) explains the inputs and how to adapt them.

##### Prerequisites
The example requires the following services, either locally or on remote machines.
* HDFS, YARN, HBase from the Hadoop ecosystem
* Spark distribution 2.1.1

##### Installing Hadoop, HBase and Spark locally

I used Java 1.8 and a pseudo-distributed Hadoop setup for this example.

**Hadoop**
* Download [Hadoop](http://www.apache.org/dyn/closer.cgi/hadoop/common/), extract it into your home directory and rename the folder to `hadoop`.
* Update `core-site.xml` and `hdfs-site.xml` using the [single-cluster setup guide](http://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-common/SingleCluster.html#Pseudo-Distributed_Operation).

**HBase**
* Download [HBase](http://www.apache.org/dyn/closer.cgi/hbase/), extract it into your home directory and rename the folder to `hbase`.
* Update `hbase-site.xml` using the [HBase quick start](https://hbase.apache.org/book.html#quickstart).

**Spark**
* Download [Spark](https://spark.apache.org/downloads.html), extract it into your home directory and rename the folder to `spark`.

##### Start all the required services

```bash
$ ~/hadoop/sbin/start-dfs.sh
$ ~/hadoop/sbin/start-yarn.sh
$ ~/hbase/bin/start-hbase.sh
```

You can save these commands in `~/start.sh` to start all three services with one script.

##### Code walkthrough

The `ImportCsvToHBase` class reads the YAML file, creates a Spark session and configures the HBase connection.

Check out the [source code](https://github.com/scriperdj/import-csv-to-hbase-spark/blob/master/src/main/java/examples/spark/ImportCsvToHBase.java) for implementation details.

The application broadcasts the HBase row key and value mappings to the workers.

Spark reads the CSV file into an RDD and converts each record to an HBase row using the schema in `params.yml`.

Finally, the application writes the rows to HBase and stops the Spark session.

##### Execution & debugging

* Use Maven to build a JAR with all dependencies included.

```bash
$ mvn package
```

* Submit the JAR with `spark-submit`, passing the path to `params.yml` as an argument.

```bash
$ ~/spark/bin/spark-submit --class examples.spark.ImportCsvToHBase --master yarn target/import-csv-to-hbase-1.0-SNAPSHOT-shaded.jar params.yml
```

* Follow the job in the console or check its status in the YARN interface at `localhost:8088`.

![YARN](/images/posts/Screenshot-2017-9-24.png)

* To see worker logs, replace the application ID in this command with your own.

```bash
$ ~/hadoop/bin/yarn logs -applicationId application_1506253750715_0008
```
