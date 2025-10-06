import { Application } from "express"

const AppEndPoints = (app:Application)=>{
    app.get('/',(req,res)=>res.send('Welcome to Staff Blast')) 
}

export { AppEndPoints }