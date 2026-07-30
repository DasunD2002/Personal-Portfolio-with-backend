import educationModel from "../Models/educationModel.js";

export const getAllEducationData = async (req, res) => {
  try {
    const educationData = await educationModel.find();

    if (educationData) {
      res.status(200).json(educationData);
    } else {
      res
        .status(404)
        .json({ message: "Curently You dont have Education Data in Database" });
    }
  } catch (error) {
    res.status(500).json({
      message: "Error Occur while getting education data",
      Error: `${error}`,
    });
  }
};

export const addEducationDataValidate = (req, res, next) => {
  const {
    instituteName,
    instituteLogo,
    startDate,
    endDate,
    educationType,
    discription,
  } = req.body;

  if (
    !instituteLogo &&
    !instituteName &&
    !startDate &&
    !endDate &&
    !educationType
  ) {
    return res.status(400).json({
      message: "Required fields can't be empty...",
    });
  }

  next();
};

export const addEducationData = async (req, res) => {
  const {
    instituteName,
    instituteLogo,
    startDate,
    endDate,
    educationType,
    description,
  } = req.body;

  try {
    if (description.length > 4000) {
      return res.status(400).json({
        message: "You can't have more than 4000 characters for Description",
      });
    }

    const addEducation = await educationModel.create({
      instituteName,
      instituteLogo,
      startDate,
      endDate,
      educationType,
      description,
    });

    res.status(201).json({
      addEducation,
      message: "Education Successfully Added to the System",
    });
  } catch (error) {
    res.status(500).json({
      error: error,
      message: "Error Occur while adding Education Data into database",
    });
  }
};

export const updateEducationDetails = async (req, res) => {
  const { id } = req.params;
  const {
    instituteName,
    instituteLogo,
    startDate,
    endDate,
    educationType,
    description,
  } = req.body;

  if (
    !instituteLogo &&
    !instituteName &&
    !startDate &&
    !endDate &&
    !educationType
  ) {
    return res.status(400).json({
      message: "Required fields can't be empty...",
    });
  }

  if (description.length > 4000) {
    return res.status(400).json({
      message: "You can't have more than 4000 characters for Description",
    });
  }

  try {
    const updateDetails = await educationModel.findByIdAndUpdate(
      id,
      {
        instituteName,
        instituteLogo,
        startDate,
        endDate,
        educationType,
        description,
      },
      { returnDocument: "after", runValidators: true },
    );

    return res.status(200).json({
      message: "Education data sucessfully updated",
      data: updateDetails,
    });
  } catch (error) {
    res.status(500).json({
      error: error,
      message: "Error Occur while updating Education Data into database",
    });
  }
};

export const deleteEducationData = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ message: "Pass Education ID for Delete education data" });
  }

  try {
    await educationModel.findByIdAndDelete(id);

    return res
      .status(200)
      .json({ message: "Education Data Successfully Deleted..." });
  } catch (error) {
    res.status(500).json({
      error: error,
      message: "Error Occur while deleting education data.",
    });
  }
};
