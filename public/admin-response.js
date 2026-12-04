/* Never render an upstream HTML error or expose it as a JSON parsing failure. */
window.MoradaAdminResponse=async function(response){
  let data;
  try{const text=await response.text();data=JSON.parse(text);}catch{
    const error=new Error(response.status===429?'Demasiados intentos. Espera unos minutos antes de volver a ingresar.':'El servidor no pudo completar la operación. Espera unos segundos y vuelve a intentarlo.');
    error.status=response.status;throw error;
  }
  if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('La respuesta del servidor no es válida. Vuelve a intentarlo.');
  if(!response.ok){const error=new Error(typeof data.message==='string'?data.message:'No se pudo completar la operación.');error.status=response.status;error.mfaRequired=data.mfaRequired===true;throw error;}
  return data;
};
