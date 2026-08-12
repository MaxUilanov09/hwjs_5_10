import { nanoid } from "nanoid";
import { Component } from "react";

class ContactForm extends Component {
    state = {
        name: '',
        number: ''
    }

    addContact = () => {
        if (this.props.parent.state.contacts.map(obj => obj.name).includes(this.state.name)) {
            alert(`${this.state.name} is already in contacts`);
            return;
        }
        this.props.parent.setState({
            contacts: this.props.parent.state.contacts.concat([{id: nanoid(), name: this.state.name, number: this.state.number}])
        })
    }

    handleChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    };

    render() {
        return(<div>
            <p>Name</p>
            <input
                type="text"
                name="name"
                pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
                title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                required
                onChange={this.handleChange}
            />
            <p>Number</p>
            <input
                type="tel"
                name="number"
                pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                required
                onChange={this.handleChange}
            />
            <button onClick={this.addContact}>Add contact</button>
        </div>)
    }
}

export default ContactForm;