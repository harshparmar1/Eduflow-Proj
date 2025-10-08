import cloudinary from 'cloudinary';
import ErrorHandler from "../utils/ErrorHandler.js";
import { CatchAsyncError } from "../middleware/catchAsyncErrors.js";
import LayoutModel from "../models/layout.model.js";

// Create layout
export const createLayout = CatchAsyncError(async(req, res, next) => {
    try {
        const { type } = req.body;
        const isTypeExist = await LayoutModel.findOne({ type });
        
        if(isTypeExist){
            return next(new ErrorHandler(`${type} already exists`, 400));
        }

        if(type === "Banner"){
            const { image, title, subTitle } = req.body;
            const myCloud = await cloudinary.v2.uploader.upload(image, {
                folder: "layout",
            });
            const banner = {
                image: {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url,
                },
                title,
                subTitle,
            };
            await LayoutModel.create({ type:"Banner", banner });
        }

        if(type === "FAQ"){
            const { faq } = req.body;
            const faqItems = await Promise.all(
                faq.map(async(item) => {
                    return {
                        question: item.question,
                        answer: item.answer
                    };
                })
            );
            await LayoutModel.create({type:"FAQ", faq:faqItems});
        }

        if(type === "Categories"){
            const { categories } = req.body;
            const categoriesItems = await Promise.all(
                categories.map(async(item) => {
                    return {
                        title: item.title,
                    };
                })
            ); 
            await LayoutModel.create({type: "Categories", categories: categoriesItems});
        }

        res.status(200).json({
            success: true,
            message: "Layout created successfully"
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

// Get layout by type
export const getLayoutByType = CatchAsyncError(async(req, res, next) => {
    try {
        const { type } = req.params;
        
        // Convert type to proper case if needed
        const formattedType = type.charAt(0).toUpperCase() + type.slice(1);
        
        const layout = await LayoutModel.findOne({ type: formattedType });
        
        if(!layout){
            // Return empty layout instead of error if not found
            return res.status(200).json({
                success: true,
                layout: {
                    type: formattedType,
                    categories: [],  // Default empty values
                    faq: [],
                    banner: {}
                }
            });
        }

        res.status(200).json({
            success: true,
            layout,
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

// Edit layout
export const editLayout = CatchAsyncError(async(req, res, next) => {
    try {
        const { type } = req.body;
        const layout = await LayoutModel.findOne({ type });
        
        if(!layout){
            return next(new ErrorHandler(`${type} layout not found`, 404));
        }

        if(type === "Banner"){
            const { image, title, subTitle } = req.body;
            if(image){
                await cloudinary.v2.uploader.destroy(layout.banner.image.public_id);
                const myCloud = await cloudinary.v2.uploader.upload(image, {
                    folder: "layout",
                });
                layout.banner.image = {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url,
                };
            }
            if(title) layout.banner.title = title;
            if(subTitle) layout.banner.subTitle = subTitle;
            await layout.save();
        }

        if(type === "FAQ"){
            const { faq } = req.body;
            const faqItems = await Promise.all(
                faq.map(async(item) => {
                    return {
                        question: item.question,
                        answer: item.answer
                    };
                })
            );
            layout.faq = faqItems;
            await layout.save();
        }

        if(type === "Categories"){
            const { categories } = req.body;
            const categoriesItems = await Promise.all(
                categories.map(async(item) => {
                    return {
                        title: item.title,
                    };
                })
            );
            layout.categories = categoriesItems;
            await layout.save();
        }

        res.status(200).json({
            success: true,
            message: "Layout updated successfully"
        });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});