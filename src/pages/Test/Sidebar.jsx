import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar-wrapper" data-simplebar="true">
      <div className="sidebar-header">
        <div className="logo-icon">
          <img src="/assets/images/logo-icon.png" className="logo-img" alt="" />
        </div>
        <div className="logo-name flex-grow-1">
          <h5 className="mb-0">Maxton</h5>
        </div>
        <div className="sidebar-close">
          <span className="material-icons-outlined">close</span>
        </div>
      </div>
      <div className="sidebar-nav">
        {/* <!--navigation--> */}
        <ul className="metismenu" id="sidenav">
          <li>
            <Link to="/" className="has-arrow">
              <div className="parent-icon">
                <i className="material-icons-outlined">home</i>
              </div>
              <div className="menu-title">Dashboard</div>
            </Link>
            <ul>
              <li>
                <Link to="index.html">
                  <i className="material-icons-outlined">arrow_right</i>Analysis
                </Link>
              </li>
              {/* <li>
                <Link to="/">
                  <i className="material-icons-outlined">arrow_right</i>
                  eCommerce
                </Link>
              </li> */}
            </ul>
          </li>

          <li>
            <Link to="#" className="has-arrow">
              <div className="parent-icon">
                <i className="material-icons-outlined">widgets</i>
              </div>
              <div className="menu-title">Widgets</div>
            </Link>
            <ul>
              <li>
                <Link to="widgets-data.html">
                  <i className="material-icons-outlined">arrow_right</i>Data
                </Link>
              </li>
              <li>
                <Link to="widgets-static.html">
                  <i className="material-icons-outlined">arrow_right</i>Static
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">apps</i>
              </div>
              <div className="menu-title">Apps</div>
            </Link>
            <ul>
              <li>
                <Link to="app-emailbox.html">
                  <i className="material-icons-outlined">arrow_right</i>Email
                  Box
                </Link>
              </li>
              <li>
                <Link to="app-emailread.html">
                  <i className="material-icons-outlined">arrow_right</i>Email
                  Read
                </Link>
              </li>
              <li>
                <Link to="app-chat-box.html">
                  <i className="material-icons-outlined">arrow_right</i>Chat
                </Link>
              </li>
              <li>
                <Link to="/app-fullcalender">
                  <i className="material-icons-outlined">arrow_right</i>Calendar
                </Link>
              </li>
              <li>
                <Link to="app-to-do.html">
                  <i className="material-icons-outlined">arrow_right</i>To do
                </Link>
              </li>
              <li>
                <Link to="app-invoice.html">
                  <i className="material-icons-outlined">arrow_right</i>Invoice
                </Link>
              </li>
            </ul>
          </li>

          <li className="menu-label">UI Elements</li>
          {/* <li>
            <Link to="cards.html">
              <div className="parent-icon">
                <i className="material-icons-outlined">inventory_2</i>
              </div>
              <div className="menu-title">Cards</div>
            </Link>
          </li> */}

          {/* <li>
            <Link to="#" className="has-arrow">
              <div className="parent-icon">
                <i className="material-icons-outlined">shopping_bag</i>
              </div>
              <div className="menu-title">eCommerce</div>
            </Link>
            <ul>
              <li>
                <Link to="ecommerce-add-product.html">
                  <i className="material-icons-outlined">arrow_right</i>Add
                  Product
                </Link>
              </li>
              <li>
                <Link to="ecommerce-products.html">
                  <i className="material-icons-outlined">arrow_right</i>Products
                </Link>
              </li>
              <li>
                <Link to="ecommerce-customers.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Customers
                </Link>
              </li>
              <li>
                <Link to="ecommerce-customer-details.html">
                  <i className="material-icons-outlined">arrow_right</i>Customer
                  Details
                </Link>
              </li>
              <li>
                <Link to="ecommerce-orders.html">
                  <i className="material-icons-outlined">arrow_right</i>Orders
                </Link>
              </li>
              <li>
                <Link to="ecommerce-order-details.html">
                  <i className="material-icons-outlined">arrow_right</i>Order
                  Details
                </Link>
              </li>
            </ul>
          </li> */}

          {/* <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">card_giftcard</i>
              </div>
              <div className="menu-title">Components</div>
            </Link>
            <ul>
              <li>
                <Link to="component-alerts.html">
                  <i className="material-icons-outlined">arrow_right</i>Alerts
                </Link>
              </li>
              <li>
                <Link to="component-accordions.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Accordions
                </Link>
              </li>
              <li>
                <Link to="component-badges.html">
                  <i className="material-icons-outlined">arrow_right</i>Badges
                </Link>
              </li>
              <li>
                <Link to="component-buttons.html">
                  <i className="material-icons-outlined">arrow_right</i>Buttons
                </Link>
              </li>
              <li>
                <Link to="component-carousels.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Carousels
                </Link>
              </li>
              <li>
                <Link to="component-media-object.html">
                  <i className="material-icons-outlined">arrow_right</i>Media
                  Objects
                </Link>
              </li>
              <li>
                <Link to="component-modals.html">
                  <i className="material-icons-outlined">arrow_right</i>Modals
                </Link>
              </li>
              <li>
                <Link to="component-navs-tabs.html">
                  <i className="material-icons-outlined">arrow_right</i>Navs &
                  Tabs
                </Link>
              </li>
              <li>
                <Link to="component-navbar.html">
                  <i className="material-icons-outlined">arrow_right</i>Navbar
                </Link>
              </li>
              <li>
                <Link to="component-paginations.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Pagination
                </Link>
              </li>
              <li>
                <Link to="component-popovers-tooltips.html">
                  <i className="material-icons-outlined">arrow_right</i>Popovers
                  & Tooltips
                </Link>
              </li>
              <li>
                <Link to="component-progress-bars.html">
                  <i className="material-icons-outlined">arrow_right</i>Progress
                </Link>
              </li>
              <li>
                <Link to="component-spinners.html">
                  <i className="material-icons-outlined">arrow_right</i>Spinners
                </Link>
              </li>
              <li>
                <Link to="component-notifications.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Notifications
                </Link>
              </li>
              <li>
                <Link to="component-avtars-chips.html">
                  <i className="material-icons-outlined">arrow_right</i>Avatrs &
                  Chips
                </Link>
              </li>
              <li>
                <Link to="component-typography.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Typography
                </Link>
              </li>
              <li>
                <Link to="component-text-utilities.html">
                  <i className="material-icons-outlined">arrow_right</i>
                  Utilities
                </Link>
              </li>
            </ul>
          </li> */}

          {/* <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">view_agenda</i>
              </div>
              <div className="menu-title">Icons</div>
            </Link>
            <ul>
              <li>
                <Link to="icons-line-icons.html">
                  <i className="material-icons-outlined">arrow_right</i>Line
                  Icons
                </Link>
              </li>
              <li>
                <Link to="icons-boxicons.html">
                  <i className="material-icons-outlined">arrow_right</i>Boxicons
                </Link>
              </li>
              <li>
                <Link to="icons-feather-icons.html">
                  <i className="material-icons-outlined">arrow_right</i>Feather
                  Icons
                </Link>
              </li>
            </ul>
          </li> */}

          <li className="menu-label">Forms & Tables</li>
          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">toc</i>
              </div>
              <div className="menu-title">Forms</div>
            </Link>
            <ul>
              <li>
                <Link to="form-elements.html">
                  <i className="material-icons-outlined">arrow_right</i>Form
                  Elements
                </Link>
              </li>
              <li>
                <Link to="form-input-group.html">
                  <i className="material-icons-outlined">arrow_right</i>Input
                  Groups
                </Link>
              </li>
              <li>
                <Link to="form-radios-and-checkboxes.html">
                  <i className="material-icons-outlined">arrow_right</i>Radios &
                  Checkboxes
                </Link>
              </li>
              <li>
                <Link to="/form">
                  <i className="material-icons-outlined">arrow_right</i>Forms
                  Layouts
                </Link>
              </li>
              <li>
                <Link to="form-validations.html">
                  <i className="material-icons-outlined">arrow_right</i>Form
                  Validation
                </Link>
              </li>
              <li>
                <Link to="form-wizard.html">
                  <i className="material-icons-outlined">arrow_right</i>Form
                  Wizard
                </Link>
              </li>
              <li>
                <Link to="form-file-upload.html">
                  <i className="material-icons-outlined">arrow_right</i>File
                  Upload
                </Link>
              </li>
              <li>
                <Link to="/form-date-time-pickes">
                  <i className="material-icons-outlined">arrow_right</i>Date
                  Pickers
                </Link>
              </li>
              <li>
                <Link to="form-select2.html">
                  <i className="material-icons-outlined">arrow_right</i>Select2
                </Link>
              </li>
              <li>
                <Link to="form-repeater.html">
                  <i className="material-icons-outlined">arrow_right</i>Form
                  Repeater
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">api</i>
              </div>
              <div className="menu-title">Tables</div>
            </Link>
            <ul>
              {/* <li>
                <Link to="table-basic-table.html">
                  <i className="material-icons-outlined">arrow_right</i>Basic
                  Table
                </Link>
              </li> */}
              <li>
                <Link to="/table-datatable">
                  <i className="material-icons-outlined">arrow_right</i>Data
                  Table
                </Link>
              </li>
            </ul>
          </li>

          <li className="menu-label">Pages</li>
          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">lock</i>
              </div>
              <div className="menu-title">Authentication</div>
            </Link>
            <ul>
              {/* <li>
                <Link className="has-arrow" to="#">
                  <i className="material-icons-outlined">arrow_right</i>Basic
                </Link>
                <ul>
                  <li>
                    <Link to="auth-basic-login.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-basic-register.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-basic-forgot-password.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Forgot Password
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-basic-reset-password.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Reset Password
                    </Link>
                  </li>
                </ul>
              </li> */}

              {/* <li>
                <Link className="has-arrow" to="#">
                  <i className="material-icons-outlined">arrow_right</i>Cover
                </Link>
                <ul>
                  <li>
                    <Link to="auth-cover-login.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-cover-register.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-cover-forgot-password.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Forgot Password
                    </Link>
                  </li>
                  <li>
                    <Link to="auth-cover-reset-password.html" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Reset Password
                    </Link>
                  </li>
                </ul>
              </li> */}

              <li>
                <Link className="has-arrow" to="#">
                  <i className="material-icons-outlined">arrow_right</i>Boxed
                </Link>
                <ul>
                  <li>
                    <Link to="/auth-boxed-login" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to="/auth-boxed-register" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link to="/forgot-password" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Forgot Password
                    </Link>
                  </li>
                  <li>
                    <Link to="/reset-password" target="_blank">
                      <i className="material-icons-outlined">arrow_right</i>
                      Reset Password
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <Link to="user-profile.html">
              <div className="parent-icon">
                <i className="material-icons-outlined">person</i>
              </div>
              <div className="menu-title">User Profile</div>
            </Link>
          </li>

          {/* <li>
            <Link to="timeline.html">
              <div className="parent-icon">
                <i className="material-icons-outlined">join_right</i>
              </div>
              <div className="menu-title">Timeline</div>
            </Link>
          </li> */}

          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">report_problem</i>
              </div>
              <div className="menu-title">Pages</div>
            </Link>
            <ul>
              <li>
                <Link to="pages-error-404.html" target="_blank">
                  <i className="material-icons-outlined">arrow_right</i>404
                  Error
                </Link>
              </li>
              <li>
                <Link to="pages-error-505.html" target="_blank">
                  <i className="material-icons-outlined">arrow_right</i>505
                  Error
                </Link>
              </li>
              <li>
                <Link to="pages-coming-soon.html" target="_blank">
                  <i className="material-icons-outlined">arrow_right</i>Coming
                  Soon
                </Link>
              </li>
              <li>
                <Link to="pages-starter-page.html" target="_blank">
                  <i className="material-icons-outlined">arrow_right</i>Blank
                  Page
                </Link>
              </li>
            </ul>
          </li>

          {/* <li>
            <Link to="faq.html">
              <div className="parent-icon">
                <i className="material-icons-outlined">help_outline</i>
              </div>
              <div className="menu-title">FAQ</div>
            </Link>
          </li> */}

          {/* <li>
            <Link to="pricing-table.html">
              <div className="parent-icon">
                <i className="material-icons-outlined">sports_football</i>
              </div>
              <div className="menu-title">Pricing</div>
            </Link>
          </li> */}

          <li className="menu-label">Charts & Maps</li>
          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">fitbit</i>
              </div>
              <div className="menu-title">Charts</div>
            </Link>
            <ul>
              <li>
                <Link to="/charts-apex-chart">
                  <i className="material-icons-outlined">arrow_right</i>Apex
                </Link>
              </li>
              {/* <li>
                <Link to="charts-chartjs.html">
                  <i className="material-icons-outlined">arrow_right</i>Chartjs
                </Link>
              </li> */}
            </ul>
          </li>

          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">sports_football</i>
              </div>
              <div className="menu-title">Maps</div>
            </Link>
            <ul>
              <li>
                <Link to="map-google-maps.html">
                  <i className="material-icons-outlined">arrow_right</i>Google
                  Maps
                </Link>
              </li>
              <li>
                <Link to="map-vector-maps.html">
                  <i className="material-icons-outlined">arrow_right</i>Vector
                  Maps
                </Link>
              </li>
            </ul>
          </li>

          {/* <li className="menu-label">Others</li>
          <li>
            <Link className="has-arrow" to="#">
              <div className="parent-icon">
                <i className="material-icons-outlined">face_5</i>
              </div>
              <div className="menu-title">Menu Levels</div>
            </Link>
            <ul>
              <li>
                <Link className="has-arrow" to="#">
                  <i className="material-icons-outlined">arrow_right</i>Level
                  One
                </Link>
                <ul>
                  <li>
                    <Link className="has-arrow" to="#">
                      <i className="material-icons-outlined">arrow_right</i>
                      Level Two
                    </Link>
                    <ul>
                      <li>
                        <Link to="#">
                          <i className="material-icons-outlined">arrow_right</i>
                          Level Three
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </li> */}
          {/* <li>
            <Link to="javascrpt:;">
              <div className="parent-icon">
                <i className="material-icons-outlined">description</i>
              </div>
              <div className="menu-title">Documentation</div>
            </Link>
          </li> */}

          {/* <li>
            <Link to="javascrpt:;">
              <div className="parent-icon">
                <i className="material-icons-outlined">support</i>
              </div>
              <div className="menu-title">Support</div>
            </Link>
          </li> */}
        </ul>
        {/* <!--end navigation--> */}
      </div>
    </aside>
  );
};

export default Sidebar;

// import React from "react";
// import { Link } from "react-router-dom";

// const Sidebar = () => {
//   return (
//     <aside className="sidebar-wrapper" data-simplebar="true">
//       <div className="sidebar-header">
//         <div className="logo-icon">
//           <img src="assets/images/logo-icon.png" className="logo-img" alt="" />
//         </div>
//         <div className="logo-name flex-grow-1">
//           <h5 className="mb-0">Maxton</h5>
//         </div>
//         <div className="sidebar-close">
//           <span className="material-icons-outlined">close</span>
//         </div>
//       </div>
//       <div className="sidebar-nav">
//         {/* <!--navigation--> */}
//         <ul className="metismenu" id="sidenav">
//           <li>
//             <Link to="/" className="has-arrow">
//               <div className="parent-icon">
//                 {/* <i className="material-icons-outlined"> <Link to="/">home</Link> </i> */}
//                 <i className="material-icons-outlined">home</i>
//               </div>
//               <div className="menu-title">Dashboard</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="index.html">
//                   <i className="material-icons-outlined">arrow_right</i>Analysis
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/">
//                   <i className="material-icons-outlined">arrow_right</i>
//                   eCommerce
//                 </Link>
//               </li>
//             </ul>
//           </li>
//           <li>
//             <Link to="#" className="has-arrow">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">widgets</i>
//               </div>
//               <div className="menu-title">Widgets</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="widgets-data.html">
//                   <i className="material-icons-outlined">arrow_right</i>Data
//                 </Link>
//               </li>
//               <li>
//                 <Link to="widgets-static.html">
//                   <i className="material-icons-outlined">arrow_right</i>Static
//                 </Link>
//               </li>
//             </ul>
//           </li>

//           <li>
//             <Link className="has-arrow" to="#">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">apps</i>
//               </div>
//               <div className="menu-title">Apps</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="app-emailbox.html">
//                   <i className="material-icons-outlined">arrow_right</i>Email
//                   Box
//                 </Link>
//               </li>
//               <li>
//                 <Link to="app-emailread.html">
//                   <i className="material-icons-outlined">arrow_right</i>Email
//                   Read
//                 </Link>
//               </li>
//               <li>
//                 <Link to="app-chat-box.html">
//                   <i className="material-icons-outlined">arrow_right</i>Chat
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/app-fullcalender">
//                   <i className="material-icons-outlined">arrow_right</i>Calendar
//                 </Link>
//               </li>
//               <li>
//                 <Link to="app-to-do.html">
//                   <i className="material-icons-outlined">arrow_right</i>To do
//                 </Link>
//               </li>
//             </ul>
//           </li>

//           <li className="menu-label">Forms & Tables</li>
//           <li>
//             <Link className="has-arrow" to="#">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">toc</i>
//               </div>
//               <div className="menu-title">Forms</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="form-elements.html">
//                   <i className="material-icons-outlined">arrow_right</i>Form
//                   Elements
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-input-group.html">
//                   <i className="material-icons-outlined">arrow_right</i>Input
//                   Groups
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-radios-and-checkboxes.html">
//                   <i className="material-icons-outlined">arrow_right</i>Radios &
//                   Checkboxes
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-layouts.html">
//                   <i className="material-icons-outlined">arrow_right</i>Forms
//                   Layouts
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-validations.html">
//                   <i className="material-icons-outlined">arrow_right</i>Form
//                   Validation
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-wizard.html">
//                   <i className="material-icons-outlined">arrow_right</i>Form
//                   Wizard
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-file-upload.html">
//                   <i className="material-icons-outlined">arrow_right</i>File
//                   Upload
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-date-time-pickes.html">
//                   <i className="material-icons-outlined">arrow_right</i>Date
//                   Pickers
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-select2.html">
//                   <i className="material-icons-outlined">arrow_right</i>Select2
//                 </Link>
//               </li>
//               <li>
//                 <Link to="form-repeater.html">
//                   <i className="material-icons-outlined">arrow_right</i>Form
//                   Repeater
//                 </Link>
//               </li>
//             </ul>
//           </li>
//           <li>
//             <Link className="has-arrow" to="#">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">api</i>
//               </div>
//               <div className="menu-title">Tables</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="table-basic-table.html">
//                   <i className="material-icons-outlined">arrow_right</i>Basic
//                   Table
//                 </Link>
//               </li>
//               <li>
//                 <Link to="table-datatable.html">
//                   <i className="material-icons-outlined">arrow_right</i>Data
//                   Table
//                 </Link>
//               </li>
//             </ul>
//           </li>
//           <li className="menu-label">Pages</li>
//           <li>
//             <Link className="has-arrow" to="#">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">lock</i>
//               </div>
//               <div className="menu-title">Authentication</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link className="has-arrow" to="#">
//                   <i className="material-icons-outlined">arrow_right</i>Basic
//                 </Link>
//                 <ul>
//                   <li>
//                     <Link to="auth-basic-login.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Login
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-basic-register.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Register
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-basic-forgot-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Forgot Password
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-basic-reset-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Reset Password
//                     </Link>
//                   </li>
//                 </ul>
//               </li>
//               <li>
//                 <Link className="has-arrow" to="#">
//                   <i className="material-icons-outlined">arrow_right</i>Cover
//                 </Link>
//                 <ul>
//                   <li>
//                     <Link to="auth-cover-login.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Login
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-cover-register.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Register
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-cover-forgot-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Forgot Password
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-cover-reset-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Reset Password
//                     </Link>
//                   </li>
//                 </ul>
//               </li>
//               <li>
//                 <Link className="has-arrow" to="#">
//                   <i className="material-icons-outlined">arrow_right</i>Boxed
//                 </Link>
//                 <ul>
//                   <li>
//                     <Link to="auth-boxed-login.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Login
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-boxed-register.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Register
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-boxed-forgot-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Forgot Password
//                     </Link>
//                   </li>
//                   <li>
//                     <Link to="auth-boxed-reset-password.html" target="_blank">
//                       <i className="material-icons-outlined">arrow_right</i>
//                       Reset Password
//                     </Link>
//                   </li>
//                 </ul>
//               </li>
//             </ul>
//           </li>
//           <li>
//             <Link to="user-profile.html">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">person</i>
//               </div>
//               <div className="menu-title">User Profile</div>
//             </Link>
//           </li>
//           <li>
//             <Link to="timeline.html">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">join_right</i>
//               </div>
//               <div className="menu-title">Timeline</div>
//             </Link>
//           </li>

//           <li className="menu-label">Charts & Maps</li>
//           <li>
//             <Link className="has-arrow" to="#">
//               <div className="parent-icon">
//                 <i className="material-icons-outlined">fitbit</i>
//               </div>
//               <div className="menu-title">Charts</div>
//             </Link>
//             <ul>
//               <li>
//                 <Link to="charts-apex-chart.html">
//                   <i className="material-icons-outlined">arrow_right</i>Apex
//                 </Link>
//               </li>
//               <li>
//                 <Link to="charts-chartjs.html">
//                   <i className="material-icons-outlined">arrow_right</i>Chartjs
//                 </Link>
//               </li>
//             </ul>
//           </li>
//         </ul>
//         {/* <!--end navigation--> */}
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;
