import { LightningElement,api } from 'lwc';

export default class P2cSliderComponent extends LightningElement {
    val = 20;

    changeHandler(event) {
        this.val = event.target.value;
    }

    @api
    resetSlider() {
        console.log('resetSlider called!');
        this.val = 50;
    }
}