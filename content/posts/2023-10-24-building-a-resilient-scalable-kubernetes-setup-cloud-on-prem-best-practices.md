---
title: "Building resilient Kubernetes clusters in the cloud and on premises"
date: "2023-10-24"
category: "Technology"
summary: "Lessons from moving a manufacturing platform from single-node Docker deployments to Kubernetes across customer sites and cloud environments."
---

In 2022, our team at Quartic.ai needed to deploy a platform across several customers’ sites. We had three goals.

- Avoid single points of failure.
- Scale as workloads grow.
- Keep services available during node failures.

Our customers in life sciences and food and beverage had strict policies on where data could live and which systems could access the internet. Some wanted dedicated deployments in the cloud. Others needed everything on premises.

![Cloud & On-Prem Best Practices](/images/posts/cloud-onprem.webp)

Here’s what we learned as we moved from Docker on a single node to Kubernetes clusters with multiple nodes.

### Kubernetes distribution

We wanted one distribution that could run a demo on a single node and grow into a multi-node deployment. We chose K3s for our internal and on-premises clusters.

![Kubernetes Cluster Architecture](/images/posts/kcl.webp)

### Storage

How would we recover user uploads if a node failed? Replicating the application alone wouldn’t protect those files. We chose Longhorn for distributed storage, replication and snapshots. OpenEBS and Ceph were other options. Network storage can add latency, so test it with your own workload and practice restoring a snapshot.

### Scaling requirements

The number of devices sending data varied by customer and grew as customers added sites. We first identified which services saw more load as devices came online. For web servers and databases, we looked at the capacity of each pod before considering horizontal pod autoscaling. Scaling out also requires spare capacity in the cluster.

### High availability

Start with the services that must survive a node failure. PostgreSQL and Redis deployments can use tools such as Patroni and Redis Sentinel. In our case, Kafka carried the data from edge devices, so keeping it available was a priority. We used the Strimzi operator to manage it.

### Monitoring stack

We used Grafana and Prometheus to monitor the cluster and investigate performance problems. Add alerts for events specific to the application alongside the standard infrastructure metrics.

### Nodes and resource limits

We used workload tests and monitoring data to size the control plane and worker nodes and set resource limits for pods. Leave room for Kubernetes itself and for the work that moves to other nodes during a failure.

### Backup and recovery

Cloud deployments may offer virtual machine snapshots. On premises, the available options depend on the storage platform. Where customer policies allow it, consider scheduling backups to cloud storage. Test the restore procedure as part of the deployment.

For more engineering stories from the team, visit the [Quartic.ai blog](https://www.quartic.ai/blog).
