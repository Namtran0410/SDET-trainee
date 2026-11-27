import http from "k6/http";
import { Options } from "k6/options";
import {check, sleep} from "k6"
import exec, {test} from "k6/execution"

const options: Options = {
    scenarios: {
        vd: {
            executor: "ramping-arrival-rate",
            maxVUs: 3000,
            preAllocatedVUs: 150,
            timeUnit: "1s",
            stages: [{duration: "10m", target: 5000}]
        }
    },
    thresholds: {
        "http_req_duration":[],
        "http_req_failed":[],
        "dropped_iterations": [],
        "checks":[]
    }
}

export default function(){
    const res = http.get(``)
} 