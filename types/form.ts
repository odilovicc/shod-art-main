export enum FormFieldType {
    TEXT = 'text',
    PASSWORD = 'password',
    NUMBER = 'number',
    SELECT = 'select',
    PHONE = 'phone',
    FILE = 'file',
    TEXTAREA = 'textarea'
}

export enum ValidationRuleType {
    REQUIRED = 'required',
    EMAIL = 'email',
    PASSWORD = 'password',
    FILE = 'file'
}

// Update IDropdownList to make label and value required
export interface IDropdownList {
    label: string | number;
    value: string | number;
    imageIcon?: string;
    icon?: string;
}

// Base FormField interface without fields
export interface BaseFormField {
    type: FormFieldType;
    key: string;
    label: string;
    class?: string;
    params?: Record<string, any>;
    error?: string | null;
    validationRules?: ValidationRuleType[];
    initialValue?: any;
    placeholder?: string;
}

// Specific interface for SELECT type with required fields
export interface SelectFormField extends BaseFormField {
    type: FormFieldType.SELECT;
    list: IDropdownList[];
}

// General FormField type as a union of possible field types
export type FormField =
    | SelectFormField
    | BaseFormField;