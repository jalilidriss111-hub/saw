// Real device capabilities. Uses Capacitor plugins when wrapped, web APIs otherwise.
const P=()=>window.Capacitor?.Plugins??{};
export async function watchGPS(on,fail){const o={enableHighAccuracy:true};
 if(window.Capacitor?.isNativePlatform?.()&&P().Geolocation){const id=await P().Geolocation.watchPosition(o,(p,e)=>p?on(p):fail(e));return()=>P().Geolocation.clearWatch({id})}
 const id=navigator.geolocation.watchPosition(on,fail,o);return()=>navigator.geolocation.clearWatch(id)}
export const camera=()=>navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
export async function remind(car){if(!car.date)return;const at=new Date(car.date+'T09:00');const n=P().LocalNotifications;
 if(n&&at>new Date()){await n.requestPermissions();await n.schedule({notifications:[{id:Math.floor(Math.random()*1e9),title:'RevX360',body:car.name,schedule:{at}}]})}}
