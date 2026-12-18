import { ErrorMessage, Field } from 'formik';
import { Box, Stack, TextField, Typography } from '@mui/material';

export function ErrorField({ name }) {
    return (
        <ErrorMessage name={name}>
            {(msg) => (
                <Box
                    component="div"
                    sx={{
                        color: 'error.main',
                        fontSize: '14px',
                        mt: 0.5,
                        pl: '4px',
                    }}
                >
                    {msg}
                </Box>
            )}
        </ErrorMessage>
    );
}

export default function FormField({ type = 'text', name, placeholder }) {
    return (
        <Box component="div" sx={{ mb: '25px' }}>
            <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
                <Typography
                    component="label"
                    variant="body2"
                    sx={{
                        width: '100px',
                        textAlign: 'left',
                        color: 'primary.contrastText',
                    }}
                >
                    {placeholder}
                </Typography>
                <Field
                    as={TextField}
                    fullWidth
                    size="small"
                    type={type}
                    placeholder={placeholder}
                    name={name}
                />
            </Stack>
            <ErrorField name={name} />
        </Box>
    );
}
