import {Component} from 'react'

import './index.css'

class Feedback extends Component {
  state = {bool: true}

  onClickImage = () => {
    this.setState({bool: false})
  }

  emojiItem = () => {
    const {resources} = this.props
    const {emojis} = resources

    const {id} = emojis
    return (
      <div className="cardItem">
        <p className="mainParagraph">
          How satisfied are you with our customer support performance?
        </p>
        <ul>
          {emojis.map(eachItem => (
            <li key={eachItem.id}>
              <button onClick={this.onClickImage} type="button">
                {' '}
                <img src={eachItem.imageUrl} alt={eachItem.name} key={id} />
              </button>
              <br />
              <span>{eachItem.name}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  onThankImage = () => {
    const {resources} = this.props
    const {loveEmojiUrl} = resources

    return (
      <div className="thankuCard">
        <img alt="love emoji" className="loveImg" src={loveEmojiUrl} />
        <h2>Thank You!</h2>
        <p className="thankpara">
          We will use your feedback to improve our customer support performance.
        </p>
      </div>
    )
  }

  render() {
    const {bool} = this.state

    return (
      <div className="mainContainer">
        {bool ? this.emojiItem() : this.onThankImage()}
      </div>
    )
  }
}
export default Feedback
