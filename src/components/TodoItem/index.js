// Write your code here
import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  OnDelete = () => {
    const {everySentence, deleteTodo} = this.props
    deleteTodo(everySentence.id)
  }

  render() {
    const {everySentence} = this.props
    const {title} = everySentence
    return (
      <li className="listItem">
        <div className="titleContainer">
          <p className="para">{title}</p>
          <button className="button" type="button" onClick={this.OnDelete}>
            Delete
          </button>
        </div>
      </li>
    )
  }
}
export default TodoItem
