import React, { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowsRotate } from '@fortawesome/free-solid-svg-icons'
import { faXTwitter } from '@fortawesome/free-brands-svg-icons'
import './RandomQuote.css'

export const RandomQuote = () => {

    const [quote, setQuote] = useState({
        text: "",
        author: "",
    });

    const fetchQuote = async () => {
        try {
            const response = await fetch(
                "https://api.api-ninjas.com/v2/randomquotes",
                {
                    headers: {
                        "X-Api-Key": process.env.REACT_APP_API_NINJAS_KEY,
                    },
                }
            );

            const data = await response.json();

            setQuote({
                text: data[0].quote,
                author: data[0].author,
            });
        } catch (err) {
            console.error("Failed to fetch quote");
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    return (
        <div className="quote-container">
            <div className="quote-card">
                <div className="quote-text">{quote.text}</div>

                <div className="quote-footer">
                    <div className="quote-author">— {quote.author}</div>

                    <div className="quote-actions">
                        <FontAwesomeIcon
                            icon={faArrowsRotate}
                            className="quote-icon"
                            onClick={fetchQuote}
                        />
                        <FontAwesomeIcon
                            icon={faXTwitter}
                            className="quote-icon"
                            onClick={() => { window.open(`https://twitter.com/intent/tweet?text=${quote.text} - ${quote.author}`) }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
