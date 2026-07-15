
// various data of redis
  // strings
  // hashes
  // lists
  // sets
  // 



  import {createClient }from "redis"



  const redisUrl = process.env.REDIS_URL ||"redis://localhost:6379";

  const redis = createClient({url:redisUrl})


    async function run(){

        //open connection redis server 

        await redis.connect()

        console.log("redis is connected")
        console.log(await redis.ping())

        const stringkey = "demo:pageviews"
        await redis.set(stringkey, 100)

        const pageview = await redis.get(stringkey);
        console.log(pageview)

        const afterInc = await redis.incr(stringkey)
        console.log(afterInc)

        //hash

        //stores many small fields into one key

    const hashKey = "demo:user:123"

    await redis.hSet(hashKey,{
        name:"harsh",
        city:"usa"
    })

    const profileInfo = await redis.hGetAll(hashKey)
    console.log(profileInfo)


    //list 
    // redis list ordered collection of values

    const  listKey = "demo:messsage";

    await redis.lPush(listKey, "hello")

    await redis.lPush(listKey, "hi ,redis")

    const msg =  await redis.lRange(listKey , 0 , -1)
    console.log(msg)


    // setkey

    const setKey = "Demo:tags"

      await redis.sAdd(setKey, "nodejs")
      await redis.sAdd(setKey, "nextjs")

      await redis.sAdd(setKey, "nextjs")


      const addCount = await redis.sCard(setKey)
      console.log(addCount)

      const rankKey = "demO:leaderbaord"

      await redis.zAdd(rankKey,{score:100, value:"palyer_a"})
      await redis.zAdd(rankKey,{score:100, value:"palyer_a"})

      const newScore = await redis.zIncrBy(rankKey, 50 , "palyer_a")
      console.log(newScore)


      const rank = await redis.zRevRank(rankKey, "palyer_b");

      console.log(rank)

      const optKey = "demo:opt"

      await redis.set(optKey,"12556")

      await redis.expire(optKey, 60)

      const ttl = await redis.ttl(optKey)
      console.log(ttl)

      await redis.quit()

  
      

    


    }

    run().catch((error)=>{

        console.error("demon failed:", error)
        process.exit(1)
    })