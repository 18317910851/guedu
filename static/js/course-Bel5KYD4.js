/*!  build: Vue Shop Vite 
     copyright: https://vuejs-core.cn/shop-vite   
     time: 2026-06-18 15:58:54 
 */
import{h as e}from"./main-DB9wOcwW.js";function r(t){return e({url:"/course/getList",method:"get",params:t})}const s=t=>e({url:"/course/doEdit",method:"post",data:t}),u=t=>e({url:"/course/doDelete",method:"post",data:t});function n(t){return e({url:"/course/bindCourse",method:"post",data:t})}export{s as a,n as b,u as d,r as g};
