import * as Yup from 'yup';
import { PHONE_REGEX } from './regex';

export const schema = Yup.object({
    fullName: Yup.string()
        .trim()
        .max(40, 'Too Long!')
        .required('Full name is required!'),
    email: Yup.string()
        .trim()
        .email('Oh-Oh! Invalid email address.')
        .required('Email is required!'),
    phone: Yup.string()
        .trim()
        .matches(PHONE_REGEX, 'Oh-Oh! Invalid phone number.')
        .required('Phone number is required!'),
    address: Yup.object({
        city: Yup.string()
            .trim()
            .max(50, 'Too Long!')
            .required('City is required!'),
        state: Yup.string()
            .trim()
            .max(50, 'Too Long!')
            .required('State is required!'),
        postalCode: Yup.string()
            .trim()
            .max(20, 'Too Long!')
            .required('Postal code is required!'),
    }),
});
