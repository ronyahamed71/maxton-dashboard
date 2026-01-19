import React from "react";
import { Link } from "react-router-dom";

const FusionCard = () => {
  return (
    <main className="main-wrapper">
      <div className="main-content">
        {/* <!--breadcrumb--> */}
        <div className="page-breadcrumb d-none d-sm-flex align-items-center mb-3">
          <div className="breadcrumb-title pe-3">Dashboard</div>
          <div className="ps-3">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0 p-0">
                <li className="breadcrumb-item">
                  <Link to="#">
                    <i className="bx bx-home-alt"></i>
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Analysis
                </li>
              </ol>
            </nav>
          </div>
          <div className="ms-auto">
            <div className="btn-group">
              <button type="button" className="btn btn-primary">
                Settings
              </button>
              <button
                type="button"
                className="btn btn-primary split-bg-primary dropdown-toggle dropdown-toggle-split"
                data-bs-toggle="dropdown"
              >
                <span className="visually-hidden">Toggle Dropdown</span>
              </button>
              <div className="dropdown-menu dropdown-menu-right dropdown-menu-lg-end">
                <Link className="dropdown-item" to="#">
                  Action
                </Link>
                <Link className="dropdown-item" to="#">
                  Another action
                </Link>
                <Link className="dropdown-item" to="#">
                  Something else here
                </Link>
                <div className="dropdown-divider"></div>
                <Link className="dropdown-item" to="#">
                  Separated link
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* <!--end row--> */}

        <div className="row row-cols-1 row-cols-lg-3 row-cols-xxl-5 g-3">
          {/* Card 1 */}
          <div className="col d-flex">
            <div className="card rounded-4 w-100">
              <div className="card-body">
                <div className="mb-3 d-flex align-items-center justify-content-between">
                  <div className="wh-42 d-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary">
                    <span className="material-icons-outlined fs-5">
                      point_of_sale
                    </span>
                  </div>

                  {/* <div className="texttt">
                    <h4 className="mb-0 text-right">
                      100.000 <span className="fs-5">BDT</span>
                    </h4>
                    <p className="mb-3 text-right">Today Sales</p>
                  </div> */}
                </div>
                <h4 className="mb-0 text-center">
                  100.000 <span className="fs-5">BDT</span>
                </h4>
                <p className="mb-3 text-center">Today Sales</p>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">20.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Cash Sales</p>
                  </div>
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">40.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Sales Due</p>
                  </div>
                </div>
                <div id="chart1"></div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col d-flex">
            <div className="card rounded-4 w-100">
              <div className="card-body">
                <div className="mb-3 d-flex align-items-center justify-content-between">
                  <div className="wh-42 d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10 text-success">
                    <span className="material-icons-outlined fs-5">
                      attach_money
                    </span>
                  </div>
                </div>
                <h4 className="mb-0 text-center">100.000 BDT</h4>
                <p className="mb-3 text-center">Today Purchase</p>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">00.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Cash Purchase</p>
                  </div>
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">00.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Purchase Due</p>
                  </div>
                </div>
                <div id="chart2"></div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col d-flex">
            <div className="card rounded-4 w-100">
              <div className="card-body">
                <div className="mb-3 d-flex align-items-center justify-content-between">
                  <div className="wh-42 d-flex align-items-center justify-content-center rounded-circle bg-info bg-opacity-10 text-info">
                    <span className="material-icons-outlined fs-5">
                      visibility
                    </span>
                  </div>
                </div>
                <h4 className="mb-0 text-center">000.000 BDT</h4>
                <p className="mb-3 text-center">Today Costs</p>
                <div id="chart3"></div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col d-flex">
            <div className="card rounded-4 w-100">
              <div className="card-body">
                <div className="mb-3 d-flex align-items-center justify-content-between">
                  <div className="wh-42 d-flex align-items-center justify-content-center rounded-circle bg-warning bg-opacity-10 text-warning">
                    <span class="material-icons-outlined fs-5">
                      leaderboard
                    </span>
                  </div>
                </div>
                <h4 className="mb-0 text-center">000.000 BDT</h4>
                <p className="mb-3 text-center">Today Collection</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">00.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Sales Collection</p>
                  </div>
                  <div className="">
                    <h4 className="mb-0 text-center fs-6">00.000 BDT</h4>
                    <p className="mb-3 text-center fs-6">Due Collection</p>
                  </div>
                </div>
                <div id="chart4"></div>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="col d-flex">
            <div className="card rounded-4 w-100">
              <div className="card-body">
                <div className="mb-3 d-flex align-items-center justify-content-between">
                  <div className="wh-42 d-flex align-items-center justify-content-center rounded-circle bg-secondary bg-opacity-10 text-secondary">
                    <span className="material-icons-outlined fs-5">
                      trending_up
                    </span>
                  </div>
                </div>
                <h4 className="mb-0 text-center">000.000</h4>
                <p className="mb-3 text-center">Today Profite</p>
                <div id="chart5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default FusionCard;
