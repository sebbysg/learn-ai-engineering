---
title: System design building blocks
description: Fourteen blocks that most large systems rearrange, including search and model serving.
sidebar:
  order: 3
---

Almost every large system is the same few blocks arranged differently. Learn what problem each block solves, and you can reason about a system you have never seen.

## Handling requests

| Block | Problem it solves |
| --- | --- |
| Client, server, and API | Who asks, who answers, and the agreed way of asking |
| Load balancer | Spreads requests over several servers |
| Cache | Keeps popular answers close, so the slow path runs less often |

## Storing data

| Block | Problem it solves |
| --- | --- |
| SQL or NoSQL database | Strict tables, or flexible records |
| Replication | The same data in several places, for safety and reads |
| Sharding | Different data in different places, when one machine is not enough |

## Moving work

| Block | Problem it solves |
| --- | --- |
| Message queue | A waiting line for work that can finish later |
| WebSocket or another open connection | The server can speak first, and answers can stream |

## Files and distance

| Block | Problem it solves |
| --- | --- |
| CDN | Copies of files near the user |
| Object storage | A large store for files such as PDFs and model artefacts |

## Keeping it healthy

| Block | Problem it solves |
| --- | --- |
| Rate limiting | Caps how much each caller may ask for |
| Monitoring, logging, and alerting | Knowing when and why it breaks |

## Machine learning blocks

| Block | Problem it solves |
| --- | --- |
| Vector database | Finding passages by meaning, not only by keyword |
| Model serving | Running a model for many users within a memory and latency budget |

## How they fit in a document chat app

1. The browser loads scripts from a CDN.
2. The question hits the API. A rate limiter checks the caller.
3. A load balancer picks an app server.
4. The server checks a cache.
5. If needed, it searches the vector database, then calls the model server.
6. The answer streams back.
7. The conversation is saved in a database, replicated for safety.
8. Slow jobs, such as parsing an uploaded PDF, go to a queue. The file sits in object storage.
9. Monitoring watches every step.

## A short design conversation

Ask before you draw. Agree what the system does, and the limits: users, latency, data location, and what a wrong answer costs. Sketch the blocks. Name the bottleneck. Say what you would measure.

For an AI application, the five blocks that come up most often are the API, the cache, the queue, the vector database, and model serving.

Next: [Portfolio project ideas](/13-scoping/portfolio-projects/).
