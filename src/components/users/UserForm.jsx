import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material';

import SaveIcon from '@mui/icons-material/Save';

function UserForm() {
    const selectedUser= useSelector(
        (state) => state.usersList.selectedUser,
    );
    const dispatch = useDispatch();
    const handleSubmit = (values, { resetForm }) => {
       
    };



    const schema = Yup.object({
        firstName: Yup.string().max(20, 'Too Long!'),
        lastName: Yup.string().max(20, 'Too Long!'),

        email: Yup.string().email('Oh-Oh! Invalid email address.'),
        phone: Yup.string().matches(
            PHONE_REGEX,
            'Oh-Oh! Invalid phone number.',
            {
                excludeEmptyString: true,
            },
        ),
    });

    const renderForm = ({ isValid, setFieldValue, resetForm }) => {
        const clearField = (fieldName) => () => {
            setFieldValue(fieldName, '');
        };

        const handleReset = () => {
            resetForm();
            dispatch();
        };
    };
    return (
        <Form>
            <Stack>
                {/* Name */}
                <Field
                   
                />
                <ErrorMessage name={name}>
                    {(msg) => (
                        <Box
                            component="div"
                            sx={{
                                color: 'error.main',
                                fontSize: '23px',
                                mt: 0,
                                mb: '10px',
                                pl: '4px',
                            }}
                        >
                            {msg}
                        </Box>
                    )}
                </ErrorMessage>
                <Card>
                    <Field
                       
                    />
                    <ErrorMessage name={name}>
                        {(msg) => (
                            <Box
                                component="div"
                                sx={{
                                    color: 'error.main',
                                    fontSize: '23px',
                                    mt: 0,
                                    mb: '10px',
                                    pl: '4px',
                                }}
                            >
                                {msg}
                            </Box>
                        )}
                    </ErrorMessage>
                </Card>
                <Card>
                    <Field
                        
                    />
                    <ErrorMessage name={name}>
                        {(msg) => (
                            <Box
                                component="div"
                                sx={{
                                    color: 'error.main',
                                    fontSize: '23px',
                                    mt: 0,
                                    mb: '10px',
                                    pl: '4px',
                                }}
                            >
                                {msg}
                            </Box>
                        )}
                    </ErrorMessage>
                </Card>
                <Button>Save</Button>
                <Button>Reset</Button>
                <Button>Return</Button>
                {/* Contact -> Email & Phone */}
                {/* Address -> City, State, Zipcode  */}
                {/* Save/Reset/Return */}
            </Stack>
        </Form>
    );

    return (
        <Formik
            initialValues={}
            onSubmit={handleSubmit}
            enableReinitialize={true}
            validationSchema={schema}
            validateOnChange={false}
            validateOnBlur={true}
        >
            {renderForm}
        </Formik>
    );
}
export default UserForm;
