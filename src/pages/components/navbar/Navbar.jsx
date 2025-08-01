import "./navbar.css";
import user from "../static/images/user.png";
import image1 from "../static/images/image 1.png"
import heart from '../static/images/heart.png'
import clock from '../static/images/clock.png'
import adress from '../static/images/map-marker-alt.png'
import sign from '../static/images/sign-in.png'
import line from '../static/images/Line 7.png'

function Navbar() {
    return (
        <div>
            <div className="navBarWrapper">
                <div className="mainNaviWrapper">
                    <div className="lineNaviWrapper">
                        <div className="naviWrapper">
                            <div className="naviBlockWrapper">
                                <div className="anchorWrapper">
                                    <a href="*">Каталог</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">О компании</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Способы оплаты</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Доставка</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Отзывы</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Дисконтные карты</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Видео</a>
                                </div>
                                <div className="anchorWrapper">
                                    <a href="*">Контакты</a>
                                </div>
                                
                            </div>
                            
                        </div>
                        <div className="authWrapper">
                            
                            <div className="anchorWrapper2">
                                <img src={user} alt="" />
                                <a href="*">Войти</a> 
                            </div>
                            <div className="anchorWrapper2">
                                <img src={sign} alt="" />
                                <a href="*">Регистрация</a>
                            </div>
                            
                            
                        </div>
                    </div>
                </div>
                <div className="contactWrapper">
                    <div className="logoWrapper">
                        <img src={image1} alt="" />
                        <p>сеть цветочных оптово-розничных центров</p>
                    </div>

                    <div className="centerWrapper">
                        <div className="phoneWrapper">
                            <div className="phoneNumberWrapper">
                                <a href="tel:+7 965 151 18 39">+7 965 151 18 39</a>
                            </div>
                            <div className="phoneNumberWrapper">
                                <a href="tel:+7 916 122 18 98">+7 916 122 18 98</a>
                            </div>
                        
                        
                        </div>
                        <div className="adressWrapper">
                            <div className="timeWorkWrapper">
                                <img src={clock} alt="" />
                                <div className="timeWrapper">
                                    <p>Ждем вас с 8:00 до 22:00</p>
                                </div>
                            
                            </div>
                            <div className="centreAdressWrapper">
                                <img src={adress} alt="" />
                                <div className="mapWrapper">
                                    <a href="*">Адреса цветочных центров</a>
                                </div>
                            
                            </div>
                        </div>
                    </div>
                    <div className="likeBasketWrapper">
                        <div className="likeWrapper">
                            <img src={heart} alt="" />
                            <a href="*">Избранное</a>
                        </div>
                        <div className="basketWrapper">

                        </div>
                </div>
                    </div>
                    
                <div className="assortWrapper">
                    <div className="namesWrapper">
                        <div className="piecesWrapper">
                            <div className="pieceNameWrapper">
                                <a href="*">БУКЕТЫ</a>
                            </div>
                            <img src={line} alt="" />
                            <div className="pieceNameWrapper">
                                <a href="*">РОЗЫ</a>
                            </div>
                            <div className="pieceNameWrapper">
                                <a href="*">ЦВЕТЫ</a>
                            </div>
                            <div className="pieceNameWrapper">
                                <a href="*">ГОРШЕЧНЫЕ РАСТЕНИЯ</a>
                            </div>
                            <div className="pieceNameWrapper">
                                <a href="*">ПОВОД</a>
                            </div>
                            <div className="pieceNameWrapper">
                                <a href="*">ПОДАРКИ</a>
                            </div>
                            <div className="pieceNameWrapper">
                                <a href="*">АКЦИИ</a>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Navbar