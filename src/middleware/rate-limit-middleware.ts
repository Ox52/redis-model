
import { Request,Response, NextFunction } from "express"
import { redisClient } from "../redis/client"

const RATE_LIMIT_WINDOW_SECNODS = 60

const RATE_LIMIT_MAZ_REQUEST = 5


export  async function productRateLimiter(  req: Request , res:Response , next:NextFunction){


    try{

        // each ip will get its own counter in redis
        //rate_limit:prodcuts: 127.0.5.5
        // rate_limit:products:::1

        //let say one user is crossing the limit - it will not block everyone

    //  real prod pattern - this will go behind a proxy or laod balancer


     const ip = req.ip || "unknow"

     const rateLimitedkeys = `rate_limited:${ip}`
 
     // redis is very good here 


     const requestCount = await redisClient.incr(rateLimitedkeys)

     //after 60 seconds redis will delete this key and start counting fromn fresh

     if(requestCount ===1 ){

        await redisClient.expire(rateLimitedkeys , RATE_LIMIT_WINDOW_SECNODS)
  
     }

     res.setHeader("X-RatedLIMIT-LIMIT" , RATE_LIMIT_MAZ_REQUEST)

     res.setHeader("x-RatedLIMIT_LIMIT", 

        Math.max(0 , RATE_LIMIT_MAZ_REQUEST- requestCount)
     )

     if(requestCount >RATE_LIMIT_MAZ_REQUEST){

        return res.status(429).json({

            success:false,

            message:"to many request"
        })
     }





        next()
    }catch(error){

        console.log("rate limit reddis error " , error)
        next(error)
    }

 
}