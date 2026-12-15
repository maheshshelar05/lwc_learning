import { LightningElement } from 'lwc';

export default class Looping extends LightningElement {
    carList = ["BMW","Mercedes","Toyota","KIA","TATA","Hyundai"]
    ceos = [
        {id:1, name:"Elon Musk", company:"Tesla"},
        {id:2, name:"Sundar Pichai", company:"Google"},
        {id:3, name:"Satya Nadella", company:"Microsoft"},
        {id:4, name:"Tim Cook", company:"Apple"},
        {id:5, name:"Mark Zuckerberg", company:"Meta"}
    ]
}