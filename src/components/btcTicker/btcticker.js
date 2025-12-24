import React,  { Component } from 'react'
import arrowup from '../../assets/arrowup.png'
import arrowdown from '../../assets/arrowdown.png'
import line from '../../assets/substract.png'
import './btcticker.css'
import { rateBTCtoEUR, changeBTCtoEUR24h } from '../../lib/btcPriceFetchAPI';

class BTCTicker extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rate: 0,
      movement: 0,
    }
  }


  componentDidMount() {
    const poll = async () => {
      try {
        const [price, change] = await Promise.all([rateBTCtoEUR(), changeBTCtoEUR24h()]);
        if (typeof change === 'number') this.setState({ movement: Number(change.toFixed(2)) });
        if (typeof price === 'number') this.setState({ rate: price.toFixed(2) });
      } catch (e) {
        // Keep last known value if the public endpoint rate-limits or fails
      }
    };

    poll();
    // Coingecko rate limits: keep polling gentle.
    this.intervalId = window.setInterval(poll, 60000);

  }

  componentWillUnmount() {
    if (this.intervalId) window.clearInterval(this.intervalId);
  }

  render() {
    const ticker = this.state.movement
    let src;

    if (ticker > 0) {
      src = arrowup
    } else if (ticker < 0){
      src = arrowdown
    } else src = line

    return (
      <div className='ticker'>
        <p className="price"> ₿ = €{this.state.rate}</p>
        <p className='movement'> {this.state.movement}%</p>
        <img className='arrow' src={src} />
      </div>
    )
  }

}

export default BTCTicker
