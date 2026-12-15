import City from '@salesforce/schema/Asset.City';
import { LightningElement ,track} from 'lwc';

export default class HelloWorld extends LightningElement {
    name="Mahesh";
    title="aura";
    
    changeHandler(event){
        this.title = event.target.value

    }
   @track address={
        city:'pune',
        pincode:3001
    }

    trackHandler(event){
        this.address.city = event.target.value

    }

    username=['mahash ','jayesh','purvesh', 'dipesh']

    get firstUser()
    {
        return this.username[0];
    }
}