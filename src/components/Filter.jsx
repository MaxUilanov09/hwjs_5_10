import { Component } from "react";

class Filter extends Component {

    handleChange = (event) => {
        const { name, value } = event.target;
        this.props.parent.setState({ [name]: value });
    };

    render() {
        return(<>
            <p>Find contacts by name</p>
            <input type="text" name="filter" onChange={this.handleChange}/>
        </>)
    }
}

export default Filter;