import { LightningElement } from 'lwc';

export default class HelloConditionalRendering extends LightningElement {

    name
    isVisible=false;
    handleClick(){
        this.isVisible=true;
    }

    changeHandler(event){
        this.name = event.target.value
    }
    get helloMethod()
    {
        return this.name ==="hello"
    }
}