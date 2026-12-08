import React, { Component } from 'react';

class Content extends Component {
    constructor(props) {
        super(props);

        this.state = {
            firstChanged: false,
            secondChanged: false
        };
    }

    render() {
        return (
            <main>
                <p>
                    Дата народження: 14 квітня 2007 року.
                    Місце народження: Бориспіль.
                </p>

                <p>
                    Освіта: закінчила Бориспільський ліцей
                    «Перспектива». Зараз навчаюся в КПІ.
                </p>

                <h3>Мої хобі</h3>

                <ul>
                    <li>Читати</li>
                    <li>Слухати музику</li>
                    <li>Спати</li>
                </ul>

                <h3>Мої улюблені книги та фільми</h3>

                <ol>
                    <li
                        className={this.state.firstChanged ? 'changed' : ''}
                        onClick={() => this.setState({
                            firstChanged: !this.state.firstChanged
                        })}
                    >
                        Новела «Повелитель таємниць»
                    </li>

                    <li
                        className={this.state.secondChanged ? 'changed' : ''}
                        onClick={() => this.setState({
                            secondChanged: !this.state.secondChanged
                        })}
                    >
                        Серіал «Supernatural»
                    </li>

                    <li>Серіал «Вовченя»</li>
                    <li>Серіал «Щоденники вампіра»</li>
                </ol>

                <h3>Улюблене місто</h3>

                <p>
                    Моє улюблене місто — Київ. Це столиця України
                    та одне з найбільших і найцікавіших міст країни.
                    Мені подобається Київ своєю атмосферою,
                    красивою архітектурою, великою кількістю
                    парків та цікавих місць. У місті поєднуються
                    сучасні будівлі та історичні пам'ятки, тому
                    Київ завжди цікаво відвідувати.
                </p>
            </main>
        );
    }
}

export default Content;
