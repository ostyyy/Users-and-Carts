import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Formik } from 'formik';

import { Box, Button, Stack, Typography } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';

import { getUserById, updateUser } from '../../store/slices/usersSlice';
import FormField from './FormField';
import { schema } from '../../utils/validation';

const fieldsetSx = {
    border: '2px solid #61b8f1',
    borderRadius: '10px',
    p: '20px',
    mb: '30px',
    mt: '30px',
    minWidth: 0,
    bgcolor: '#f5feffb9',
};

const legendSx = {
    fontSize: '20px',
    fontWeight: 600,
    color: 'primary.main',
};

function UserForm() {
    const { userId } = useParams();
    const navigateTo = useNavigate();
    const selectedUser = useSelector((state) => state.usersList.selectedUser);
    const dispatch = useDispatch();

    useEffect(() => {
        if (userId && selectedUser?.id != userId) {
            dispatch(getUserById(userId));
        }
    }, [dispatch, userId, selectedUser?.id]);

    const initialValues = {
        fullName:
            `${selectedUser?.firstName ?? ''} ${selectedUser?.lastName ?? ''}`.trim(),
        email: selectedUser?.email ?? '',
        phone: selectedUser?.phone ?? '',
        address: {
            city: selectedUser?.address?.city ?? '',
            state: selectedUser?.address?.state ?? '',
            postalCode: selectedUser?.address?.postalCode ?? '',
        },
    };

    const handleReturn = () => {
        navigateTo('/users');
    };

    const handleSubmit = async (values, { resetForm }) => {
        const [firstName = '', lastName = ''] = values.fullName
            .trim()
            .split(' ');

        const updatedUser = {
            id: selectedUser?.id ?? Number(userId),
            firstName,
            lastName,
            email: values.email.trim(),
            phone: values.phone.trim(),
            address: {
                city: values.address.city.trim(),
                state: values.address.state.trim(),
                postalCode: values.address.postalCode.trim(),
            },
        };

        await dispatch(updateUser(updatedUser));
        resetForm({ values });
        handleReturn();
    };

    const renderForm = ({ isValid, resetForm, dirty }) => {
        const handleReset = () => {
            resetForm();
        };

        return (
            <Form>
                <FormField name="fullName" placeholder="Name" />

                {/* Contact -> Email & Phone */}
                <Box component="fieldset" sx={fieldsetSx}>
                    <Typography component="legend" sx={legendSx}>
                        Contact
                    </Typography>

                    <FormField name="email" placeholder="Email" />
                    <FormField name="phone" placeholder="Phone" />
                </Box>

                {/* Address -> City, State, Zipcode  */}
                <Box component="fieldset" sx={fieldsetSx}>
                    <Typography component="legend" sx={legendSx}>
                        Address
                    </Typography>

                    <FormField name="address.city" placeholder="City" />
                    <FormField name="address.state" placeholder="State" />
                    <FormField
                        name="address.postalCode"
                        placeholder="Zipcode"
                    />
                </Box>

                <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                        m: '15px',
                        alignItems: 'center',
                    }}
                >
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={!isValid || !dirty}
                        color="success"
                        startIcon={<SaveIcon />}
                    >
                        Save
                    </Button>
                    <Button
                        variant="contained"
                        type="button"
                        color="secondary"
                        onClick={handleReset}
                        disabled={!dirty}
                    >
                        Reset
                    </Button>
                    <Button
                        variant="contained"
                        type="button"
                        color="secondary"
                        onClick={handleReturn}
                    >
                        Return
                    </Button>
                </Stack>
            </Form>
        );
    };

    return (
        <Formik
            initialValues={initialValues}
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

// dirty: boolean ---> Returns true if values are not deeply equal from initial values, false otherwise.
