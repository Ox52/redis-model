
import {createClient }from "redis"
import { json } from "stream/consumers";



const redisUrl = process.env.REDIS_URL ||"redis://localhost:6379";

const redis = createClient({url:redisUrl})

//cache key there


const cacheKey  = "demo:products"

const cacheTtlsec = 60  // cache will expire after 60 seconds

let dbproducts = ["keybaord", "mouse" , "laptop"]

async function run(){

    await redis.connect()
//first request is always cache miss

let cached = await redis.get(cacheKey)

//cache aside pattern 

if(cached){

    console.log("cached hit")
    console.log("Data" , JSON.parse(cached))


}else{

    console.log("cached miss")

    //read from db
    const products = dbproducts

    //set and save the products in redis cache
    //setEx - also saves ttl so ur cache doesnt live forever 

    await redis.setEx(cacheKey , cacheTtlsec , JSON.stringify(products))


}


//stale cache
dbproducts = ["keyboard" , "mouse" , "laptoop" , "desktop"]

cached = await redis.get(cacheKey)
console.log("cacahed data ", JSON.parse(cached!))



//cached invalidation 

await redis.del(cacheKey)
console.log("cache deleted")

cached = await redis.get(cacheKey)

if(!cached){

    console.log("cache data after deleted")

    //data from ur db changes


    const freshProducts = dbproducts

    await redis.setEx(cacheKey,cacheTtlsec, JSON.stringify(freshProducts));

    console.log("freshdata" , freshProducts)
}
await redis.quit()
   
}

run().catch((error)=>{

    console.error("demon failed:", error)
    process.exit(1)
})