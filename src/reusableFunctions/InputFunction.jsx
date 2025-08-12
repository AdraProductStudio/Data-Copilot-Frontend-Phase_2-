import { Fragment } from "react"
import CustomInput from "../reusableComponents/CustomInput"
import CustomSelect from "../reusableComponents/CustomSelect"

export const InputFunction = (fields) => {
    console.log(fields)

    return fields?.map((field, index) => {
        switch (field?.category) {
            case "input":
                return (
                    <Fragment key={index}>
                        <CustomInput
                            labelName={field.labelName}
                            required={field.required}
                            className={field.className}
                            name={field.name}
                            value={field.value}
                            onChange={field.onChange}
                            type={field.type}
                            category={field.category}
                            placeholder={field.placeholder}
                        />
                    </Fragment>
                )

            case "normal_select":
                return (
                    <Fragment key={index}>
                        <CustomSelect
                            labelName={field.labelName}
                            name={field.name}
                            value={field.value}
                            onChange={field.onChange}
                            className={field.className}
                            options={field.options}
                            required={field.required}
                        />
                    </Fragment>
                )


            default:
                return null
        }
    })
}