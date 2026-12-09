import http from "k6/http";
import { sleep, check } from "k6";
// criando variavel de ambiente
const baseUrl = __ENV.BASE_URL || 'http://localhost:3000/api-docs/#/default/';

export const options = {
  //se quiser configurar rumpup ou rampdown deve colocar stages
  // estages e igual arrays com varios componentes
  //cada componente tera 2 valores duration e targe
  //na primeira linha por exemplo diz que apos 5seg teremos 10 usuarios
  //cada duration seria um step
  // nas durations abaixo explica uma ramp completa iniciando em 5 seg no total de 10 users
  //depois mantendo por 10 seg com 10 users
  //e por fim chegando a 0 users em 3seg
  //stages:[
  //{duration:'5s' ,target: 10 },
  //{duration: '10s', target: 10 },
  //{duration: '3s', target: 0 }
  //],
  vus: 5,
  duration: "8s",
  /*//colocando threshould
thresholds:{
   http_req_duration: [{
    thresholds: 'avg<=50',
    abortOnFail: true
    //fail caso avg <=250
   },
  {
    thresholds: 'p(95)<=250',
    abortOnFail: false
    //No fail caso p(95) <=250
  }],
},
  thresholds: {
    http_req_duration: ['avg<=200', 'p(95)<=250'],
    http_req_failed: ['rate<=0.01'],
    http_reqs: ['count<=40'],
    vus_max:['value<=4']
} 
    */
};

export default function () {
    let resStatus = http.get(`${baseUrl}status`);
    check(resStatus, {
        'status HTTP 200': (response) => response.status === 200,
    });
    sleep(1);
};

      