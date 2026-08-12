import { Component } from "react";

class ContactList extends Component {

    deleteContact(objId) {
        return () => {
            this.props.parent.setState({
                contacts: this.props.parent.state.contacts.filter(obj => obj.id !== objId)
            });
        }
    }

    render() {
        return(<ul>
            {this.props.parent.state.contacts.map(obj => obj.name.toLowerCase().includes(this.props.parent.state.filter.toLowerCase()) ? (<li key={obj.id}>{obj.name}: {obj.number} <button onClick={this.deleteContact(obj.id)}>Delete</button></li>) : (<></>))}
        </ul>)
    }
}

export default ContactList;