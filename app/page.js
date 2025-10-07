'use client';
import {Tabs, Collapse} from 'antd';

const {TabPane} = Tabs;
const {Panel} = Collapse;
export default function Home() {
  return (
    <div style={{ minHeight: "100vh", padding: "50px 30px 50px 30px", justifyContent: "center" }}>
      <h1 style={{ textAlign: "center" }}>Tabs & Collapse Example</h1>
      <h1 style={{ textAlign: "center" }}>TEPAN</h1>
      
      <div style={{ maxWidth: "600px", margin: "0 auto", marginTop: "50px" }}>
        <Tabs defaultActiveKey="1" centered>
        <TabPane tab='Profile' key="1">
          <p style={{ textAlign: "center", fontSize: "20px" }}>Welcome to my profile</p>
        </TabPane>
        <TabPane tab='Settings' key="2">
          <Collapse accordion>
            <Panel header="Change Password" key="1">
              <p>To change your password, go to the settings page and click on 'Change Password'.</p>
            </Panel>
            <Panel header="Privacy Settings" key="2">
              <p>You can adjust your privacy settings in the settings page under 'Privacy'.</p>
            </Panel>
            <Panel header="Notification Settings" key="3">
              <p>Manage your notification preferences in the settings page under 'Notifications'.</p>
            </Panel>
          </Collapse>
        </TabPane>
        <TabPane tab='Help' key="3">
          <Collapse accordion>
            <Panel header="FAQ 1" key="1">
              <p>This is the answer to FAQ 1.</p>
            </Panel>
            <Panel header="FAQ 2" key="2">
              <p>This is the answer to FAQ 2.</p>
            </Panel>
          </Collapse>
        </TabPane>
      </Tabs>
      </div>
    </div>
  );
}
