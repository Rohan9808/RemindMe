Task Service Project

A Node.js microservice for managing users and tasks, integrated with RabbitMQ for asynchronous notifications.

Overview

This project is designed as a simple microservice system where:

Users can be added and managed.

Users can create tasks.

Once a task is created, it is sent to a Notification Service via RabbitMQ to deliver notifications asynchronously.

This architecture ensures decoupling between the task management and notification systems, allowing for scalable and maintainable microservices.
