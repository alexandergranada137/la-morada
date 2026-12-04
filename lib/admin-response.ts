// Authentication must fail closed with JSON, even when the framework emits HTML.
export async function adminJsonResponse(work:()=>Promise<Response>):Promise<Response>{
  const failure=(status:number)=>Response.json({ok:false,message:'El servidor no pudo completar el acceso. Espera unos segundos y vuelve a intentarlo.'},{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  try{
    const response=await work();
    if(response.status>=300&&response.status<400)return response;
    if(!response.headers.get('Content-Type')?.includes('application/json'))return failure(response.status>=500?response.status:502);
    return response;
  }catch{return failure(503);}
}
