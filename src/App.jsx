import {useState} from 'react'
import './App.css'
import imgCanada from '../src/assets/img-canada.jpg'
import imgGcc from '../src/assets/img-gcc.jpg'
import imgIndia from '../src/assets/img-india.jpg'
import imgChina from '../src/assets/img-china.jpg'
import imgPortugal from '../src/assets/img-portugal.jpg'
import imgJordan from '../src/assets/img-jordan.jpg'
import imgEnergy from '../src/assets/img-energy.jpg'
import imgManufacturing from '../src/assets/img-manufacturing.jpg'
import imgRobotics from '../src/assets/img-robotics.jpg'
import imgMining from '../src/assets/img-mining.jpg'
import imgHealthcare from '../src/assets/img-healthcare.jpg'
import Header from "./Components/Header/Header.jsx"
import ContactForm from "./Components/Contact/ContactForm.jsx";
import Footer from "./Components/Footer/Footer.jsx";

function App() {
    const [count, setCount] = useState(0)

    return (
        <>
            <Header/>

            <div className="hero d-flex align-items-end justify-content-center">
                <div className="container">
                    <div className="row mb-5 pb-5 align-items-center justify-content-between">
                        <div className="col-md-6">
                            <div className={'kwg-text-label mb-3'}><span
                                className={'bg-white'}>Cross-Border Advisory</span></div>
                            <h1 className={'h1_xxlarge text-white'}>The best of a global firm and a boutique.</h1>
                        </div>

                        <div className="col-lg-5">
                            <p className={'text-white'}>KWG Ventures is a boutique cross-border advisory offering one
                                accountable partner for expansion across Canada, the GCC, India, China, Portugal, and
                                Jordan.</p>
                            <a href="#contact" className={'btn btn-primary'}>Book a Consultation
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <path
                                        d="M500.7 267.3L512 256l-11.3-11.3-144-144L345.4 89.4 322.7 112l11.3 11.3L450.7 240 16 240 0 240l0 32 16 0 434.7 0L334.1 388.7 322.7 400l22.6 22.6 11.3-11.3 144-144z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/*                <figure>*/}
                {/*                    <img src={imgHero} alt="The discipline of a global firm. The accountability of a boutique*/}
                {/*"/>*/}
                {/*                </figure>*/}
            </div>

            <div className={'bg-white py-80'}>
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-lg-9">
                            <div className={'kwg-text-label mb-3'}><span className={'bg-dark'}>Who We Are</span></div>
                            <h2>KWG Ventures advises Oil & Gas and Power companies globally on BOO/BOT and EPC&F
                                projects. We create lasting value through global expertise, market knowledge, and
                                on-ground experience.</h2>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-3 col-md-6 pe-lg-4">
                            <div className={'border-top pt-4'}>
                                <div className={'text-count'}>6</div>
                                <p className={'text-medium text-black-50'}>Corridors covered</p>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 px-lg-4">
                            <div className={'border-top pt-4'}>
                                <div className={'text-count'}>5</div>
                                <p className={'text-medium text-black-50'}>Priority sectors</p>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 px-lg-4">
                            <div className={'border-top pt-4'}>
                                <div className={'text-count'}>17+</div>
                                <p className={'text-medium text-black-50'}>Years cross-border</p>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6 ps-lg-4">
                            <div className={'border-top pt-4'}>
                                <div className={'text-count'}>1</div>
                                <p className={'text-medium text-black-50'}>Accountable partner</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-80">
                <div className="container">
                    <div className="row align-items-end justify-content-between mb-5">
                        <div className="col-lg-4">
                            <div className={'kwg-text-label mb-3'}><span className={'bg-dark'}>What we do</span></div>
                            <h2>Four pillars. <br/> One mandate.</h2>
                        </div>

                        <div className="col-lg-7">
                            <p className={'text-large'}>KWG Ventures operates at the intersection of capital, corridors
                                and industrial execution — combining the depth of a global firm with the accountability
                                of a boutique.</p>
                        </div>
                    </div>

                    <div className="row align-items-stretch">
                        <div className="col-lg-3 col-md-6 pe-lg-3 mb-4 mb-lg-0">
                            <div className="kwg-text-label kwg-no-label mb-3"><span className="bg-white px-2">1</span>
                            </div>
                            <h4 className="pb-2 pe-lg-3">Government & Regulatory Affairs</h4>
                            <p className="pb-0 pe-lg-4">Government relations, lobbying and policy navigation across six
                                global corridors, with trusted access to key ministries and regulators.</p>
                        </div>

                        <div className="col-lg-3 col-md-6 pe-lg-5 mb-4 mb-lg-0">
                            <div className="kwg-text-label kwg-no-label mb-3"><span className="bg-white px-2">2</span>
                            </div>
                            <h4 className="pb-2">Strategy & Investment Advisory</h4>
                            <p className="pb-0">Legal structuring, immigration, licensing, tax and entity setup through
                                trusted local partners across key global markets.</p>
                        </div>

                        <div className="col-lg-3 col-md-6 pe-lg-4 mb-4 mb-lg-0">
                            <div className="kwg-text-label kwg-no-label mb-3"><span className="bg-white px-2">3</span>
                            </div>
                            <h4 className="pb-2">Legal, Immigration & Market Setup</h4>
                            <p className="pb-0 pe-lg-2">Market strategy, entry planning, deal origination and capital
                                structuring across energy, mining, robotics, manufacturing and healthcare.</p>
                        </div>

                        <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
                            <div className="kwg-text-label kwg-no-label mb-3"><span className="bg-white px-2">4</span>
                            </div>
                            <h4 className="pb-2">Business Development & Operating Leadership</h4>
                            <p className="pb-0">Partnership development, JV structuring, off-take and operational
                                leadership to launch, grow and transform businesses globally.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-80 bg-white">
                <div className="container">
                    <div className="row align-items-end justify-content-between mb-4">
                        <div className="col-lg-4">
                            <div className={'kwg-text-label mb-3'}><span className={'bg-dark'}>Six Corridors</span>
                            </div>
                            <h2>Where we operate with depth</h2>
                        </div>

                        <div className="col-lg-7">
                            <p className={'text-large'}>We do not chase every geography. We commit to six, deeply — each
                                chosen for durable structural tailwinds, capital depth and relationships built over two
                                decades.</p>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgCanada} alt="Canada"/>
                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span
                                        className={'bg-white'}>North America</span></div>
                                    <h3 className={'text-white pb-0'}>Canada</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>HQ · G7 · CETA gateway</p>
                                        <p className={'text-white pb-0'}>Toronto-headquartered. Deep access to Canadian
                                            critical-minerals investors, clean-energy capital and med-tech
                                            ecosystems.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgGcc} alt="GCC"/>

                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span
                                        className={'bg-white'}>Middle East</span></div>
                                    <h3 className={'text-white pb-0'}>GCC</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>Sovereign & industrial mandates</p>
                                        <p className={'text-white pb-0'}>Two decades on the ground across UAE, Saudi
                                            Arabia and Kuwait — advising sovereign platforms, family offices and
                                            industrial conglomerates on cross-border expansion.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgIndia} alt="India"/>

                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span
                                        className={'bg-white'}>South Asia</span></div>
                                    <h3 className={'text-white pb-0'}>India</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>Industrial infrastructure depth</p>
                                        <p className={'text-white px-lg-3 pb-0'}>Native network across Delhi, Mumbai and
                                            Bengaluru. Advisory to global players entering India, and to Indian
                                            corporates expanding outward.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgChina} alt="China"/>

                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span className={'bg-white'}>East Asia</span>
                                    </div>
                                    <h3 className={'text-white pb-0'}>China</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>Operating-level access</p>
                                        <p className={'text-white pb-0'}>Direct operating relationships with Chinese
                                            industrial groups across supply-chain, EV and industrial automation
                                            clusters.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgPortugal} alt="Portugal"/>

                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span className={'bg-white'}>Europe</span>
                                    </div>
                                    <h3 className={'text-white pb-0'}>Portugal</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>EU / Schengen access</p>
                                        <p className={'text-white pb-0'}>Lisbon corridor for European market entry,
                                            nearshoring and Atlantic industrial logistics.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4 mb-4">
                            <div className="img-holder">
                                <img className={'w-100'} src={imgJordan} alt="Jordan"/>

                                <div className="txt">
                                    <div className={'kwg-text-label mb-2'}><span
                                        className={'bg-white'}>Middle East</span></div>
                                    <h3 className={'text-white pb-0'}>Jordan</h3>

                                    <div className={'txt-hidden'}>
                                        <p className={'text-primary pb-2'}>Regional network</p>
                                        <p className={'text-white px-lg-4 pb-0'}>Amman as a stable pivot into Levant
                                            markets, healthcare, energy transition and regional trade.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-80">
                <div className="container">
                    <div className="row justify-content-between mb-4">
                        <div className="col-lg-4 pe-lg-5">
                            <div className={'sticky-top'}>
                                <div className={'kwg-text-label mb-3'}><span className={'bg-dark'}>Sector Focus</span>
                                </div>
                                <h2>Five industries where structural capital is moving</h2>
                                <p className={'text-large'}>Our sector focus reflects where cross-border capital, policy
                                    alignment and industrial capability are converging over the next decade.</p>

                                <a href="#contact" className="btn btn-primary">Book a Consultation
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                        <path
                                            d="M500.7 267.3L512 256l-11.3-11.3-144-144L345.4 89.4 322.7 112l11.3 11.3L450.7 240 16 240 0 240l0 32 16 0 434.7 0L334.1 388.7 322.7 400l22.6 22.6 11.3-11.3 144-144z"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-7 sticky-fold">
                            <div className="sticky-top">
                                <div className={'sticky-top'}>
                                    <div className={'thumb-holder'}>
                                        <img className={'w-100'} src={imgEnergy} alt="Energy"/>

                                        <div className="txt">
                                            <div className="kwg-text-label kwg-no-label mb-3"><span
                                                className="bg-white px-2">1</span></div>
                                            <h3 className="pb-2 pe-lg-3">Energy</h3>
                                            <p className={'pb-0'}>Oil & gas, renewables, energy transition, refinery
                                                investments and grid-scale infrastructure.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className={'sticky-top'}>
                                    <div className={'thumb-holder sticky-top'}>
                                        <img className={'w-100'} src={imgMining} alt="GCC"/>

                                        <div className="txt">
                                            <div className="kwg-text-label kwg-no-label mb-3"><span
                                                className="bg-white px-2">2</span></div>
                                            <h3 className="pb-2 pe-lg-3">Mining</h3>
                                            <p className={'pb-0'}>Critical minerals, off-take structuring and downstream
                                                processing partnerships across supply-chain corridors.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className={'sticky-top'}>
                                    <div className={'thumb-holder sticky-top'}>
                                        <img className={'w-100'} src={imgRobotics} alt="GCC"/>

                                        <div className="txt">
                                            <div className="kwg-text-label kwg-no-label mb-3"><span
                                                className="bg-white px-2">3</span></div>
                                            <h3 className="pb-2 pe-lg-3">Robotics</h3>
                                            <p className={'pb-0'}>Outdoor industrial robotics, warehouse automation and
                                                applied AI in industrial field operations.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className={'sticky-top'}>
                                    <div className={'thumb-holder sticky-top'}>
                                        <img className={'w-100'} src={imgManufacturing} alt="GCC"/>

                                        <div className="txt">
                                            <div className="kwg-text-label kwg-no-label mb-3"><span
                                                className="bg-white px-2">4</span></div>
                                            <h3 className="pb-2 pe-lg-3">Manufacturing</h3>
                                            <p className={'pb-0'}>Mid-cap manufacturing, nearshoring, lean operations
                                                and industrial supply-chain repositioning across three continents.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className={'sticky-top'}>
                                    <div className={'thumb-holder sticky-top'}>
                                        <img className={'w-100'} src={imgHealthcare} alt="GCC"/>

                                        <div className="txt">
                                            <div className="kwg-text-label kwg-no-label mb-3"><span
                                                className="bg-white px-2">5</span></div>
                                            <h3 className="pb-2 pe-lg-3">Healthcare</h3>
                                            <p className={'pb-0'}>Cross-border healthtech partnerships bridging North
                                                American innovation with GCC and South Asian markets.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="process" className="kwg-process bg-white py-80">
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-5 pe-lg-5 me-lg-5">
                            <div className="sticky-top">
                                <div className="kwg-text-label mb-3"><span className="bg-dark">The Client Journey</span>
                                </div>
                                <h2>Full-stack advisory under a single mandate</h2>
                                <p className="mb-3 pe-lg-5">We navigate every dimension of a cross-border move —
                                    lobbying, government relations, immigration, legal, setup, strategy and business
                                    development — with the discipline of a global firm and the accountability of a
                                    boutique.</p>
                                <a href="#contact" className="btn btn-primary">Book a Consultation
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                        <path
                                            d="M500.7 267.3L512 256l-11.3-11.3-144-144L345.4 89.4 322.7 112l11.3 11.3L450.7 240 16 240 0 240l0 32 16 0 434.7 0L334.1 388.7 322.7 400l22.6 22.6 11.3-11.3 144-144z"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-5 pt-5">
                            <article>
                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Weeks 1–3</b></span></p>


                                    <h4 className="pb-2">Positioning & Diagnostic</h4>
                                    <p>Corridor selection, opportunity sizing and competitive positioning. A private
                                        diagnostic memo — investor-grade, evidence-first — with a clear go/no-go
                                        recommendation.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Opportunity thesis</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Corridor comparison</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Diagnostic memo</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Weeks 3-8</b></span></p>


                                    <h4 className="pb-2">Government & Regulatory</h4>
                                    <p>Direct engagement with ministries, regulators and sovereign platforms. Lobbying
                                        and government-relations strategy calibrated to the specific corridor and
                                        sector.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Stakeholder map</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Regulatory pathway</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Ministerial introductions</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Weeks 8-14</b></span></p>


                                    <h4 className="pb-2">Legal, Immigration & Setup</h4>
                                    <p>Entity structuring, licensing, tax, and immigration/mobility. A single
                                        accountable owner across a curated network of on-the-ground legal and compliance
                                        partners.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Entity structure</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Licensing & approvals</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Executive mobility</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Weeks 10-20</b></span></p>


                                    <h4 className="pb-2">Strategy & Capital</h4>
                                    <p>Country strategy, org design, capital plan and deal origination. Introductions to
                                        sovereign, institutional and family-office capital where relevant.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Go-to-market plan</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Capital roadmap</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Deal origination</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Months 4-12</b></span></p>


                                    <h4 className="pb-2">Business Development</h4>
                                    <p>Partnership formation, JV structuring, off-take and commercial execution. Warm
                                        introductions to decision-makers, not vendor lists.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Partnership targets</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>JV & term sheets</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Off-take structures</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                                <aside>
                                    <p className={'text-primary text-medium'}><span
                                        className={'border-bottom border-primary'}><b>Ongoing</b></span></p>


                                    <h4 className="pb-2">Ongoing Stewardship</h4>
                                    <p>Board-level advisory and operating oversight to protect and compound the outcome
                                        after transaction close.</p>

                                    <p className={'pb-0'}><b>Typical deliverables</b></p>
                                    <table className={'table'}>
                                        <tbody>
                                        <tr>
                                            <td>Board advisory</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Operating cadence</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>

                                        <tr>
                                            <td>Portfolio compounding</td>
                                            <td className={'text-end text-black-50'}>Deliverable</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </aside>

                            </article>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-80">
                <div className="container">
                    <div className="row align-items-end justify-content-between mb-5">
                        <div className="col-lg-4">
                            <div className="kwg-text-label mb-3"><span
                                className="bg-dark">Full-Stack Capabilities</span></div>
                            <h2>A single roof for every cross-border decision</h2>
                        </div>
                        <div className="col-lg-7">
                            <p className="text-large">We assemble the specialists — legal, immigration, tax,
                                regulatory, capital, operations — and hold the line on outcome. You engage one
                                partner; we orchestrate the rest.</p>
                            <a href="#contact" className="btn btn-primary">Book a Consultation
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                    <path
                                        d="M500.7 267.3L512 256l-11.3-11.3-144-144L345.4 89.4 322.7 112l11.3 11.3L450.7 240 16 240 0 240l0 32 16 0 434.7 0L334.1 388.7 322.7 400l22.6 22.6 11.3-11.3 144-144z"></path>
                                </svg>
                            </a>
                        </div>
                    </div>


                    <div className="row">
                        <div className="col-lg-4">
                            <div className="kwg-card">
                                <div className="kwg-card-body">
                                    <ul className={'check-ul-list mb-0'}>
                                        <li>Lobbying & Advocacy</li>
                                        <li>Immigration & Mobility</li>
                                        <li>Licensing & Approvals</li>
                                        <li>Capital Structuring</li>
                                        <li className={'mb-0'}>Operating Leadership</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="kwg-card">
                                <div className="kwg-card-body">
                                    <ul className={'check-ul-list mb-0'}>
                                        <li>Government Relations</li>
                                        <li>Legal Structuring</li>
                                        <li>Market Entry Strategy</li>
                                        <li>Partnership & JV Formation</li>
                                        <li className={'mb-0'}>Turnaround & Restructuring</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="kwg-card">
                                <div className="kwg-card-body">
                                    <ul className={'check-ul-list mb-0'}>
                                        <li>Regulatory Navigation</li>
                                        <li>Entity & Tax Setup</li>
                                        <li>Deal Origination</li>
                                        <li>Off-Take & Trade Structuring</li>
                                        <li className={'mb-0'}>Board-Level Stewardship</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="py-80">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-lg-5">
                            <div className="kwg-card h-100">
                            <div className="kwg-card-body h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <div className="kwg-text-label mb-3"><span
                                        className="bg-dark">Get in touch</span></div>
                                    <h2>Let's grow globally, together</h2>
                                    <p>Tell us about your ambition — corridor, sector, capital. We respond within two
                                        business
                                        days with a tailored point of view.</p>
                                </div>

                                <div>
                                    <p className="text-primary text-medium pb-2"><span
                                        className="border-bottom border-primary"><b>Email</b></span></p>

                                    <p className="mb-2">
                                        <svg className="icon-primary me-2 mb-1" height="1em"
                                             xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path
                                                d="M493.6 163c-24.88-19.62-45.5-35.37-164.3-121.6C312.7 29.21 279.7 0 256.4 0H255.6C232.3 0 199.3 29.21 182.6 41.38C63.88 127.6 43.25 143.4 18.38 163C6.75 172 0 186 0 200.8v247.2C0 483.3 28.65 512 64 512h384c35.35 0 64-28.67 64-64.01V200.8C512 186 505.3 172 493.6 163zM464 448c0 8.822-7.178 16-16 16H64c-8.822 0-16-7.178-16-16V276.7l136.1 113.4C204.3 406.8 229.8 416 256 416s51.75-9.211 71.97-26.01L464 276.7V448zM464 214.2l-166.8 138.1c-23.19 19.28-59.34 19.27-82.47 .0156L48 214.2l.1055-13.48c23.24-18.33 42.25-32.97 162.9-120.6c3.082-2.254 6.674-5.027 10.63-8.094C229.4 65.99 246.7 52.59 256 48.62c9.312 3.973 26.62 17.37 34.41 23.41c3.959 3.066 7.553 5.84 10.76 8.186C421.6 167.7 440.7 182.4 464 200.8V214.2z"></path>
                                        </svg>
                                        <a href="mailto:info@kwg-ventures.com">info@kwg-ventures.com</a></p>

                                    <p className="text-primary text-medium pb-2"><span
                                        className="border-bottom border-primary"><b>Phone</b></span></p>

                                    <p className="pt-2">
                                        <svg className="icon-primary me-2" height="1em" xmlns="http://www.w3.org/2000/svg"
                                             viewBox="0 0 512 512">
                                            <path
                                                d="M480.3 320.3L382.1 278.2c-21.41-9.281-46.64-3.109-61.2 14.95l-27.44 33.5c-44.78-25.75-82.29-63.25-108-107.1l33.55-27.48c17.91-14.62 24.09-39.7 15.02-61.05L191.7 31.53c-10.16-23.2-35.34-35.86-59.87-30.19l-91.25 21.06C16.7 27.86 0 48.83 0 73.39c0 241.9 196.7 438.6 438.6 438.6c24.56 0 45.53-16.69 50.1-40.53l21.06-91.34C516.4 355.5 503.6 330.3 480.3 320.3zM463.9 369.3l-21.09 91.41c-.4687 1.1-2.109 3.281-4.219 3.281c-215.4 0-390.6-175.2-390.6-390.6c0-2.094 1.297-3.734 3.344-4.203l91.34-21.08c.3125-.0781 .6406-.1094 .9531-.1094c1.734 0 3.359 1.047 4.047 2.609l42.14 98.33c.75 1.766 .25 3.828-1.25 5.062L139.8 193.1c-8.625 7.062-11.25 19.14-6.344 29.14c33.01 67.23 88.26 122.5 155.5 155.5c9.1 4.906 22.09 2.281 29.16-6.344l40.01-48.87c1.109-1.406 3.187-1.938 4.922-1.125l98.26 42.09C463.2 365.2 464.3 367.3 463.9 369.3z"></path>
                                        </svg>
                                        +1 416-666-1715
                                    </p>

                                    <p className="text-primary text-medium pb-2"><span
                                        className="border-bottom border-primary"><b>Address</b></span></p>

                                    <p className="d-flex">
                                        <svg className="icon-primary me-3" height="1.4em" xmlns="http://www.w3.org/2000/svg"
                                             viewBox="0 0 384 512">
                                            <path
                                                d="M352 192c0-88.4-71.6-160-160-160S32 103.6 32 192c0 20.2 9.1 48.6 26.5 82.7c16.9 33.2 39.9 68.2 63.4 100.5c23.4 32.2 46.9 61 64.5 81.9c1.9 2.3 3.8 4.5 5.6 6.6c1.8-2.1 3.6-4.3 5.6-6.6c17.7-20.8 41.1-49.7 64.5-81.9c23.5-32.3 46.4-67.3 63.4-100.5C342.9 240.6 352 212.2 352 192zm32 0c0 88.8-120.7 237.9-170.7 295.9C200.2 503.1 192 512 192 512s-8.2-8.9-21.3-24.1C120.7 429.9 0 280.8 0 192C0 86 86 0 192 0S384 86 384 192zm-240 0a48 48 0 1 0 96 0 48 48 0 1 0 -96 0zm48 80a80 80 0 1 1 0-160 80 80 0 1 1 0 160z"/>
                                        </svg>
                                        Toronto, Canada.
                                    </p>
                                </div>
                            </div>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="kwg-card h-100">
                                <div className="kwg-card-body h-100">
                                    <ContactForm/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default App
