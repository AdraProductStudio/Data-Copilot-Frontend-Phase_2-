import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Chat from '../components/Chat';
import { PiEyeLight } from "react-icons/pi";
import { UI_InputFields } from '../utils/data';
import WorkFlowPanelRDBMS from '../components/WorkFlowPanelRDBMS';
import WorkFlowPanelAPI from '../components/WorkFlowPanelAPI';
import GlobalContext from '../../hooks/GlobalContext';
import { useContext } from 'react';



const ChatFlow = () => {

    const {
        selectedSource,
    } = useContext(GlobalContext)

    return (
        <section className='vh-100 overflow-hidden'>
            <Container className='h-100'>
                <Row className='mx-auto'>
                    {/* Left Column */}
                    <Col className='bg-white px-0 border mx-auto' sm={12} >
                        <header className='header p-3 border-bottom d-flex align-items-center'>
                            <div>
                                <h4 className='mb-2 text-dark-1'>Data Copilot</h4>
                                <h6 className='mb-0 text-grey-2'>Multi-Agent Orchestration System</h6>
                            </div>
                        </header>

                        <div className='main-content-height'>
                            <Chat />
                        </div>
                    </Col>


                    {/* Right Column */}
                    {/* <Col className='px-0' sm={12} md={8}>
                        <header className='header p-3 d-flex justify-content-between  border-bottom'>
                            <h5 className='text-dark-1'>Workflow panel</h5>
                            <p> <PiEyeLight size={25} /></p>
                        </header>
                        <div className="main-content-height p-5">
                            {
                                selectedSource === '' ?
                                    <div className="d-flex justify-content-center align-items-center h-100">
                                        <h5 className='text-grey-2'>Your form will be displayed here..</h5>
                                    </div>
                                    :
                                    selectedSource === 'API' ?
                                        <WorkFlowPanelAPI />
                                        :
                                        <WorkFlowPanelRDBMS />
                            }
                        </div>
                    </Col> */}
                </Row>
            </Container>
        </section>
    )
}

export default ChatFlow
