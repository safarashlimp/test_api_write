import { ProfileService } from "../services/profile_service.js";
import { error, success } from "../utils/response.js";

const profileService = new ProfileService();

export async function addProfile(req, res) {
  try {
    console.log("req.file:", req.file);   // Debug uploaded file
    console.log("req.body:", req.body);   // Debug form fields

    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: "No file uploaded! Please provide a photo."
      });
    }

    const profileId = await profileService.create(req.body, req.file?.filename);

    return res.status(200).json(success(res, "Profile added ✅", { profileId }));
  } catch (err) {
    console.error("Error adding profile:", err);
    return res.status(400).json(error(res, err.message || "Something went wrong"));
  }
}


//Add a new profile
// export async function addProfile(req, res) {
//     console.log("req.file:", req.file);   // should NOT be undefined
//   console.log("req.body:", req.body);
//   try {
//      const profileId = await profileService.create(req.body, req.file.filename);
// console.log(req.file);
// console.log(req.body);
//     return success(res, "Profile added ✅", { profileId: profileId }

//     );

//   } catch (err) {
//     return error(res, err.message || 400);
//   }
  
// }
//  List all profiles
export async function listProfiles(req, res) {
  try {
    const profiles = await profileService.fetchAllProfiles();
    return success(res, "Profiles fetched ✅", { profiles });
  } catch (err) {
    return error(res, err.message || 400);
  }
}
// Get profile by ID
export async function getProfileById(req, res) {
  try {
    const profile = await profileService.fetchProfileById(req.params.id);
    if (!profile) return res.status(404).json({ error: "Profile not found" });
    return success(res, "Profile fetched ✅", { profile });
  } catch (err) {
    return error(res, err.message || 400);
  }
}
//  Update profile
export async function updateProfile(req, res) {
  try {
     console.log(req.file);
     console.log(req.body);

    await profileService.updateProfileById(req.params.id, req.body, req.file);
    return success(res, "Profile updated ✅");
  } catch (err) {
    return error(res, err.message || 400);
  }
}

//  Delete profile
export async function deleteProfile(req, res) {
  try {
    await profileService.deleteProfileById(req.params.id);
    return success(res, "Profile deleted ✅");
  } catch (err) {
    return error(res, err.message || 400);
  }
}
