import me from '../../assets/1751713168335.jpg';
import loguinho from '../../assets/loguinho.png';
import sre from '../../assets/SRE-removebg-preview.png';
import cloud from '../../assets/about-me/cloud.png';
import solutions from '../../assets/about-me/developer.png';
import data from '../../assets/about-me/data.jpeg';
import gmud from '../../assets/about-me/gmud.png';
import './styles.css'

function Principal() {
    return (
        <>
            <div className='fundo'>
                <img src={me} alt="" className='me' />
                <div>
                    <p className='typing-text'>Isabella Oliveira</p>
                    <div className='banners'>
                        <p className='cargo'>ANALISTA DE ENGENHARIA DE TI PL</p>
                        <p className='cargo'>Seguros PF - Auto Digital</p>
                        <p className='cargo'>Começou no Itaú em Maio/2024</p>
                    </div>

                    <div className='certificacoes'>
                        <div className='itens'>
                            <img className="sre" src={loguinho} alt="" />
                            {/* <p className='cert-title'>API Owner</p> */}
                        </div>
                        <div className='itens'>
                            <img className="sree" src={data} alt="" />
                        </div>
                        <div className='itens'>
                            <img className="sree" src={gmud} alt="" />
                        </div>
                        <div className='itens'>
                            <img className="sree" src={sre} alt="" />
                            {/* <p className='cert-title'>SRE Trained</p> */}
                        </div>
                        <div className='itens'>
                            <img className="sree" src={cloud} alt="" />
                        </div>
                        <div className='itens'>
                            <img className="sree" src={solutions} alt="" />
                        </div>
                        {/* pegar cert de engenharia do caos */}
                  
                    </div>
                </div>
            </div>
        </>
    );
}

export default Principal;