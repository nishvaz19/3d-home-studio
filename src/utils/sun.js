// IN-159: sun direction by city, month and solar hour. Plan top is -z and faces `north` degrees.
export const CITIES={Delhi:28.6,Mumbai:19.1,Kolkata:22.6,Chennai:13.1,Bengaluru:13,Hyderabad:17.4,Kochi:9.9,Jaipur:26.9,Ahmedabad:23,Pune:18.5,Guwahati:26.1,Srinagar:34.1}
export function sunPosition(city,month,hour,north=0){
 const R=Math.PI/180, lat=CITIES[city]*R, day=month*30.4-15, dec=23.44*R*Math.sin(2*Math.PI*(284+day)/365), h=15*(hour-12)*R
 const el=Math.asin(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(h))
 const az=Math.atan2(-Math.cos(dec)*Math.sin(h),Math.sin(dec)*Math.cos(lat)-Math.cos(dec)*Math.cos(h)*Math.sin(lat)), rel=az-north*R
 return [6+Math.sin(rel)*Math.cos(el)*18,Math.max(.5,Math.sin(el)*18),4.5-Math.cos(rel)*Math.cos(el)*18]
}
