// !Do not remove the Layout import
import Layout from "@layouts/HorizontalLayout"

// ** Components
//import CustomMenu from './components/Menu'
import Navbar from "./components/navbar"
import Footer from "./components/footer"

const HorizontalLayout = (props) => (
    <Layout
        //menu={props => <CustomMenu {...props} />}
        navbar={(props) => <Navbar {...props} />}
        footer={(props) => <Footer {...props} />}
        {...props}
    >
        {props.children}
    </Layout>
)

export default HorizontalLayout
