import { LightningElement } from 'lwc';

export default class QuizApp extends LightningElement {

    selected={}
    correctAnswers = 0
    isSubmited = false
    myQuestions=[
        {
        id:"Questions1",
        question:"Which one of the following is not a directive?",
        answer:{
            a:"for:each",
            b:"if:true",
            c:"@track"
            },
        correctAnswer:"c"
        },

        {
        id:"Questions2",
        question:"Which one of the file  is invalid in LWC component folder?",
        answer:{
             a:".svg",
            b:".apex",
            c:".js"
            },
        correctAnswer:"b"
        },

        {
        id:"Questions3",
        question:"Which one of the following is not a loop?",
        answer:{
                a:"for:each",
                b:"if:true",
                c:"map loop"
            },
        correctAnswer:"c"
        }


        
    ]

    changeHandler(event){
        // console.log(event.target.name);
        // console.log("value is ",event.target.value);

        const {name , value}= event.target
        this.selected={...this.selected,[name]:value}
 
    }

    get allNotSelected(){
     
        return Object.keys(this.selected).length !== this.myQuestions.length

    }
     get isScoreFull(){
        return `slds-text-heading_large ${this.myQuestions.length === this.correctAnswers? 
                `slds-text-color_success`:`slds-text-color_error`}`
        }

    submitHandler(event){
        event.preventDefault()
       let correct = this.myQuestions.filter(item=>this.selected[item.id] === item.correctAnswer)
       this.correctAnswers = correct.length
       this.isSubmited = true
       console.log("this.correctAnswer ", this.correctAnswers)
       

    }
    resetHandler(){
        this.selected={}
        this.correctAnswers=0
        this.isSubmited = false
    }
}
