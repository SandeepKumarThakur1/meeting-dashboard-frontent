"use client";

import { useDispatch } from "react-redux";
import { addUser, updateUser } from "@/redux/features/usersSlice";
import { User } from "@/types/UserType";
import { useEffect } from "react";
import CustomInput from "@/components/ui/input/CustomInput";
import CustomButton from "@/components/ui/button/CustomButton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserFormValues, userSchema } from "@/schemas/userSchema";
import { RiUserAddFill } from "react-icons/ri";
import { FaUserEdit } from "react-icons/fa";

interface UserFormProps {
    initialData?: User;
    onSubmitSuccess?: () => void;
}

const UserForm = ({ initialData, onSubmitSuccess }: UserFormProps) => {
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<UserFormValues>({
        resolver: zodResolver(userSchema),
        defaultValues: {
            name: "",
            email: "",
            role: "User",
            number: "",
        },
    });

    useEffect(() => {
        if (initialData) {
            setValue("name", initialData.name);
            setValue("email", initialData.email);
            setValue("number", initialData.number);
        }
    }, [initialData, setValue]);

    const onSubmit = (data: UserFormValues) => {
        if (initialData) {
            dispatch(updateUser({ ...initialData, ...data }));
        } else {
            dispatch(addUser({ ...data, id: Date.now() }));
        }
        if (onSubmitSuccess) onSubmitSuccess();
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow">
            {/* Conditional Title */}
            <h2 className="text-2xl font-bold mb-6">
                {initialData ? "Edit User" : "Add New User"}
            </h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6"
            >
                {/* Name */}
                <label className="md:col-span-1 font-medium flex items-center">Name</label>
                <div className="md:col-span-11">
                    <CustomInput
                        {...register("name")}
                        placeholder="Enter full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <label className="md:col-span-1 font-medium flex items-center">Email</label>
                <div className="md:col-span-11">
                    <CustomInput
                        {...register("email")}
                        placeholder="Enter email address"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>

                {/* Phone */}
                <label className="md:col-span-1 font-medium flex items-center">Phone</label>
                <div className="md:col-span-11">
                    <CustomInput
                        type="number"
                        {...register("number")}
                        placeholder="Enter phone number"
                    />
                    {errors.number && <p className="text-red-500 text-sm">{errors.number.message}</p>}
                </div>

                {/* Submit Button */}
                <div className="md:col-span-12 flex flex-col sm:flex-row gap-2 mt-4">
                    <CustomButton
                        type="submit"
                        className="inline-flex items-center gap-2 font-medium transition cursor-pointer px-7 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow rounded-xl w-full sm:w-auto justify-center"
                    >
                        {initialData ? (
                            <>
                                <FaUserEdit />
                                Update User
                            </>
                        ) : (
                            <>
                                <RiUserAddFill />
                                Add User
                            </>
                        )}
                    </CustomButton>
                </div>
            </form>
        </div>
    );
};

export default UserForm;
