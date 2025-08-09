import React, { Component } from "react";
import { FormattedMessage } from "react-intl";
import { connect } from "react-redux";
import "./ManageDoctor.scss";
import * as actions from "../../../store/actions";
import UserRedux from "./UserRedux";

import MarkdownIt from "markdown-it";
import MdEditor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";

import Select from "react-select";
import { getAllDoctors } from "../../../services/userService";
import { LANGUAGES, CRUD_ACTIONS } from "../../../utils";
import { getDetailInforDoctor } from "../../../services/userService";

const mdParser = new MarkdownIt(/* Markdown-it options */);

class ManageDoctor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contentMarkDown: "",
      contentHTML: "",
      selectedOption: {},
      description: "",
      listDoctors: [],
      hasOldData: false,
    };
  }

  componentDidMount() {
    this.props.fetchAllDoctorsRedux();
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.props.allDoctors !== prevProps.allDoctors) {
      let dataSelect = this.buildInputData(this.props.allDoctors);
      this.setState({
        listDoctors: dataSelect,
      });
    }
    if (this.props.language !== prevProps.language) {
      let dataSelect = this.buildInputData(this.props.allDoctors);
      this.setState({
        listDoctors: dataSelect,
      });
    }
  }

  handleEditorChange = ({ html, text }) => {
    this.setState({
      contentMarkDown: text,
      contentHTML: html,
    });
  };

  buildInputData = (inputData) => {
    let result = [];
    let { language } = this.props;
    if (
      inputData &&
      inputData.length > 0 &&
      inputData.map((item, index) => {
        let object = {};
        let labelVi = `${item.lastName} ${item.firstName}`;
        let labelEn = `${item.firstName} ${item.lastName}`;
        object.label = language === LANGUAGES.VI ? labelVi : labelEn;
        object.value = item.id;
        result.push(object);
      })
    )
      return result;
  };

  handleSaveContentMarkdown = () => {
    let { hasOldData } = this.state;
    this.props.saveDescriptionDoctor({
      contentHTML: this.state.contentHTML,
      contentMarkDown: this.state.contentMarkDown,
      description: this.state.description,
      doctorId: this.state.selectedOption.value,
      action: hasOldData === true ? CRUD_ACTIONS.EDIT : CRUD_ACTIONS.CREATE,
    });
    this.setState({
      contentMarkDown: "",
      contentHTML: "",
      description: "",
      selectedOption: {},
    });
  };

  handleChangeSelect = async (selectedOption) => {
    this.setState({ selectedOption });

    let res = await getDetailInforDoctor(selectedOption.value);
    if (res && res.errCode === 0 && res.data && res.data.Markdown) {
      let selectedDoctor = res.data.Markdown;
      this.setState({
        contentHTML: selectedDoctor.contentHTML,
        contentMarkDown: selectedDoctor.contentMarkDown,
        description: selectedDoctor.description,
        hasOldData: true,
      });
    } else {
      this.setState({
        contentHTML: "",
        contentMarkDown: "",
        description: "",
        hasOldData: false,
      });
    }
  };

  handleOnChangeDesc = (event) => {
    this.setState({
      description: event.target.value,
    });
  };

  render() {
    const { hasOldData } = this.state;

    return (
      <div className="manage-doctor-container">
        <div className="manage-doctor-title">Create content for doctor</div>
        <div className="manage-doctor-editor">
          <div className="more-infor">
            <div className="content-left form-group">
              <label>Select doctor</label>
              <Select
                value={this.state.selectedOption}
                onChange={this.handleChangeSelect}
                options={this.state.listDoctors}
              />
            </div>
            <div className="content-right">
              <label>General Information</label>
              <textarea
                className="form-control"
                rows="4"
                onChange={(event) => this.handleOnChangeDesc(event)}
                value={this.state.description}
              >
                Hello, doctor!
              </textarea>
            </div>
          </div>
          <MdEditor
            style={{ height: "500px" }}
            renderHTML={(text) => mdParser.render(text)}
            onChange={this.handleEditorChange}
            value={this.state.contentMarkDown}
          />
        </div>
        <button
          className={
            hasOldData === true
              ? "save-content-doctor"
              : "create-content-doctor"
          }
          onClick={() => this.handleSaveContentMarkdown()}
        >
          {hasOldData === true ? "Save changes" : "Create contents"}
        </button>
      </div>
    );
  }
}

let mapStateToProps = (state) => {
  return {
    language: state.app.language,
    users: state.admin.users,
    allDoctors: state.admin.allDoctors,
  };
};

let mapDispatchToProps = (dispatch) => {
  return {
    fetchAllDoctorsRedux: () => dispatch(actions.fetchAllDoctors()),
    saveDescriptionDoctor: (data) => dispatch(actions.saveDoctorInfor(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(ManageDoctor);
