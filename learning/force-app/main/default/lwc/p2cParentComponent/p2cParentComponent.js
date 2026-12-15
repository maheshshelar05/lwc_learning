import { LightningElement } from 'lwc';

export default class P2cParentComponent extends LightningElement {
 
    carouselData=[
        {
           src :"https://v1.lightningdesignsystem.com/assets/images/carousel/carousel-01.jpg",
           header: "First Card",
           description :"First card description."

        },
        {
            src : "https://v1.lightningdesignsystem.com/assets/images/carousel/carousel-02.jpg",
            header :"Second Card",
            description : "Second card description.",
        }
    ]
   percentage=10
    changeHandler(event){
        this.percentage = event.target.value
    }

    handleClick(){
    //     console.log('button clicked.....');
        
    //    const sliderCalled= this.template.querySelectorAll('c-p2cSliderComponent')
    //    console.log('sliderCalled',sliderCalled)
    //      sliderCalled.resetSlider()

        this.refs.slider.resetSlider();
    }
}