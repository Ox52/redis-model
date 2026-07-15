//publish and subcribe


 //publisher sends a message

 // subscriber listens and recieve the message

 //channel is the topic name    both sides use


 import {createClient }from "redis"



 const redisUrl = process.env.REDIS_URL ||"redis://localhost:6379";



 const channel = "demo:notification"

 async function run(){

    //needs two clients
    //one client will be to publish and second one to to subscribes

const publisher = createClient({url:redisUrl})
const subcriber = createClient({url:redisUrl})

await publisher.connect()
await subcriber.connect()

console.log("publisher connected")
console.log("subscribes connected")
console.log("ping-> ", await publisher.ping());
console.log("subscriber listens")


//subcriber must be active before publish

await subcriber.subscribe(channel, (message)=>{

    const data = JSON.parse(message);
console.log("subscriber recived")
console.log("title" , data.title
)
console.log("message " , data.message
)

})

console.log("subsribe to channel " , channel)

console.log("publisher is now sending the event  " )

const event  = {


    title : "redis course",
    message:"pub/sub demo"

}


const recivers = await publisher.publish(channel , JSON.stringify(event))

console.log("pubslished event ")
console.log("active  subscriber ", recivers)


await new Promise((resolve)=> setTimeout(resolve, 300))

await subcriber.unsubscribe(channel)

await subcriber.quit()
await publisher.quit()

console.log("pub/sub demo done")



 }