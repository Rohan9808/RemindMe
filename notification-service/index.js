const amqp = require("amqplib");

let channel, connection;

async function start() {
  try {
    connection = await amqp.connect("amqp://rabbitmq");
    channel = await connection.createChannel();
    await channel.assertQueue("task_created");
    channel.consume("task_created", (msg) => {
      const taskData = JSON.parse(msg.content.toString());
      console.log("Notfication: NEW TASK", taskData);
      channel.ack(msg);
    });
  } catch (error) {
    console.error("Error while fetching tasks", error);
  }
}

start();
