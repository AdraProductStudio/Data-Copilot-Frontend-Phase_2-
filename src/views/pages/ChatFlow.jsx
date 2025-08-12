import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Chat from '../components/Chat';
import { PiEyeLight } from "react-icons/pi";
import { UI_InputFields } from '../utils/data';
import WorkFlowPanelRDBMS from '../components/WorkFlowPanelRDBMS';
import WorkFlowPanelAPI from '../components/WorkFlowPanelAPI';



const ChatFlow = () => {


    return (
        <section className='vh-100'>
            <Container fluid className=''>
                <Row className=''>
                    {/* Left Column */}
                    <Col className='bg-white px-0 border-end' sm={12} md={4}>
                        <header className='header p-3 border-bottom'>
                            <h3 className='mb-2 text-dark-1'>Data Copilot</h3>
                            <p className='mb-0 text-grey-2'>Multi-Agent Orchestration System</p>
                        </header>

                        <div className='main-content-height'>
                            <Chat />
                        </div>
                    </Col>


                    {/* Right Column */}
                    <Col className='px-0' sm={12} md={8}>
                        <header className='header p-3 d-flex justify-content-between  border-bottom'>
                            <h5 className='text-dark-1'>Workflow panel</h5>
                            <p> <PiEyeLight size={25} /></p>
                        </header>
                        <div className="main-content-height p-5">
                            <WorkFlowPanelRDBMS />
                            {/* <WorkFlowPanelAPI /> */}
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default ChatFlow
