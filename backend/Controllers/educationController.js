import educationModel from "../Models/educationModel";

export const getAllEducationData = async (req, res) => {

    try{
        const educationData = await educationModel.find();

        if(educationData){
            res.status(200).json(educationData);
        }else{
            res.status(404).json({message:"Curently You dont have Education Data in Database"});
        }

    }catch(error){
        res.status(500).json({message:"Error Occur while getting education data", Error: `${error}`});
    }
}