import React, { Component } from "react";
import { connect } from "react-redux";
import "../HomePage.scss";
import { FormattedMessage } from "react-intl";

class About extends Component {
  render() {
    return (
      <div className="section-share section-about">
        <div className="section-container">
          <div className="section-about-header">
            Truyền thông nói về Booking Care
          </div>
          <div className="section-about-content">
            <div className="content-left">
              <iframe
                frameBorder="0"
                allowFullScreen=""
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                title="CÀ PHÊ KHỞI NGHIỆP VTV1 - BOOKINGCARE - HỆ THỐNG ĐẶT LỊCH KHÁM TRỰC TUYẾN"
                width="100%"
                height="400px"
                src="https://www.youtube.com/embed/FyDQljKtWnI?autoplay=0&amp;enablejsapi=1&amp;origin=https%3A%2F%2Fbookingcare.vn&amp;widgetid=1&amp;forigin=https%3A%2F%2Fbookingcare.vn%2F&amp;aoriginsup=0&amp;gporigin=https%3A%2F%2Fwww.google.com%2F&amp;vf=1"
                id="widget2"
                data-gtm-yt-inspected-12="true"
              ></iframe>
            </div>
            <div className="content-right">
              <p>
                BookingCare là nền tảng đặt lịch khám bệnh trực tuyến hàng đầu
                tại Việt Nam, giúp kết nối người bệnh với các bác sĩ, phòng khám
                và bệnh viện uy tín trên toàn quốc. Với BookingCare, người dùng
                có thể dễ dàng tìm kiếm thông tin, lựa chọn dịch vụ y tế phù hợp
                và đặt lịch khám một cách nhanh chóng, tiện lợi và an toàn.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    isLoggedIn: state.user.isLoggedIn,
    language: state.app.language,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(About);
