import {
  AccessTime,
  ArrowForward,
  Favorite,
  Lock,
  Psychology,
  SelfImprovement,
  Star,
  VideoCall,
} from '@mui/icons-material'
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  CssBaseline,
  Grid,
  Paper,
  Stack,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#26736d',
      dark: '#15524e',
    },
    secondary: {
      main: '#d9845f',
    },
    background: {
      default: '#f7fbfa',
      paper: '#ffffff',
    },
    text: {
      primary: '#172523',
      secondary: '#5d6f6b',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h1: {
      fontWeight: 800,
    },
    h2: {
      fontWeight: 800,
    },
    h3: {
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
})

const services = [
  {
    icon: <SelfImprovement />,
    title: 'Individual Therapy',
    text: 'Private sessions for stress, anxiety, confidence, and daily emotional support.',
  },
  {
    icon: <Favorite />,
    title: 'Couples Support',
    text: 'Guided conversations to improve communication, trust, and shared decisions.',
  },
  {
    icon: <VideoCall />,
    title: 'Online Sessions',
    text: 'Meet licensed therapists from home with secure video appointments.',
  },
]

const therapists = [
  {
    name: 'Dr. Lina Adel',
    specialty: 'Anxiety and burnout',
    rating: '4.9',
    color: '#26736d',
  },
  {
    name: 'Omar Nabil',
    specialty: 'Relationships',
    rating: '4.8',
    color: '#d9845f',
  },
  {
    name: 'Maya Hassan',
    specialty: 'Life transitions',
    rating: '5.0',
    color: '#496a9c',
  },
]

const steps = ['Choose your therapist', 'Book a suitable time', 'Start a secure session']

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar
          position="static"
          color="transparent"
          elevation={0}
          sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ py: 1.5, justifyContent: 'space-between' }}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <Psychology />
                </Avatar>
                <Typography variant="h6" color="text.primary" fontWeight={800}>
                  MindCare
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Button color="inherit">Services</Button>
                <Button color="inherit">Therapists</Button>
                <Button color="inherit">How it works</Button>
              </Stack>

              <Button variant="contained" endIcon={<ArrowForward />} sx={{ px: 2.5 }}>
                Book Now
              </Button>
            </Toolbar>
          </Container>
        </AppBar>

        <Box component="main">
          <Container maxWidth="lg">
            <Grid
              container
              spacing={5}
              alignItems="center"
              sx={{ minHeight: { md: 620 }, py: { xs: 7, md: 10 } }}
            >
              <Grid item xs={12} md={6}>
                <Stack spacing={3} alignItems="flex-start">
                  <Chip
                    icon={<Lock />}
                    label="Confidential online therapy"
                    color="primary"
                    variant="outlined"
                  />

                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: 40, sm: 52, md: 64 },
                      lineHeight: 1.05,
                      maxWidth: 620,
                    }}
                  >
                    Find the support you need, when you need it.
                  </Typography>

                  <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 560, lineHeight: 1.7 }}>
                    Book therapy sessions with caring specialists for stress, anxiety,
                    relationships, and personal growth.
                  </Typography>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button size="large" variant="contained" endIcon={<ArrowForward />}>
                      Start Your Journey
                    </Button>
                    <Button size="large" variant="outlined">
                      View Therapists
                    </Button>
                  </Stack>

                  <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
                    <Stack spacing={0.5}>
                      <Typography variant="h5" fontWeight={800}>
                        500+
                      </Typography>
                      <Typography color="text.secondary">Happy clients</Typography>
                    </Stack>
                    <Stack spacing={0.5}>
                      <Typography variant="h5" fontWeight={800}>
                        40+
                      </Typography>
                      <Typography color="text.secondary">Therapists</Typography>
                    </Stack>
                    <Stack spacing={0.5}>
                      <Typography variant="h5" fontWeight={800}>
                        24/7
                      </Typography>
                      <Typography color="text.secondary">Easy booking</Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, sm: 4 },
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    overflow: 'hidden',
                  }}
                >
                  <Stack spacing={3}>
                    <Box
                      sx={{
                        height: 260,
                        borderRadius: 2,
                        bgcolor: '#e4f1ee',
                        display: 'grid',
                        placeItems: 'center',
                        position: 'relative',
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 130,
                          height: 130,
                          bgcolor: 'primary.main',
                          color: 'white',
                        }}
                      >
                        <SelfImprovement sx={{ fontSize: 76 }} />
                      </Avatar>
                      <Paper
                        elevation={3}
                        sx={{ position: 'absolute', left: 24, bottom: 24, p: 2, maxWidth: 190 }}
                      >
                        <Typography fontWeight={800}>Next session</Typography>
                        <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                          <AccessTime fontSize="small" color="primary" />
                          <Typography variant="body2" color="text.secondary">
                            Today, 6:00 PM
                          </Typography>
                        </Stack>
                      </Paper>
                    </Box>

                    <Grid container spacing={2}>
                      {services.map((service) => (
                        <Grid item xs={12} sm={4} key={service.title}>
                          <Stack spacing={1} alignItems={{ xs: 'flex-start', sm: 'center' }}>
                            <Avatar sx={{ bgcolor: '#f4ded3', color: 'secondary.main' }}>
                              {service.icon}
                            </Avatar>
                            <Typography fontWeight={800} textAlign={{ sm: 'center' }}>
                              {service.title}
                            </Typography>
                          </Stack>
                        </Grid>
                      ))}
                    </Grid>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </Container>

          <Box sx={{ bgcolor: 'background.paper', py: { xs: 7, md: 9 } }}>
            <Container maxWidth="lg">
              <Stack spacing={5}>
                <Box textAlign="center">
                  <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 44 } }}>
                    Therapy that fits your life
                  </Typography>
                  <Typography color="text.secondary" mt={1.5}>
                    Simple options for different needs and schedules.
                  </Typography>
                </Box>

                <Grid container spacing={3}>
                  {services.map((service) => (
                    <Grid item xs={12} md={4} key={service.title}>
                      <Card elevation={0} sx={{ height: '100%', border: '1px solid', borderColor: 'divider' }}>
                        <CardContent sx={{ p: 3 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', mb: 2 }}>{service.icon}</Avatar>
                          <Typography variant="h5" fontWeight={800} gutterBottom>
                            {service.title}
                          </Typography>
                          <Typography color="text.secondary" lineHeight={1.7}>
                            {service.text}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Container>
          </Box>

          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
            <Grid container spacing={5} alignItems="center">
              <Grid item xs={12} md={5}>
                <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 44 } }}>
                  Meet trusted therapists
                </Typography>
                <Typography color="text.secondary" mt={2} lineHeight={1.8}>
                  Browse specialists by topic, language, availability, and session type.
                  Every profile is designed to help users feel confident before booking.
                </Typography>
              </Grid>

              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  {therapists.map((therapist) => (
                    <Grid item xs={12} sm={4} key={therapist.name}>
                      <Paper elevation={0} sx={{ p: 2.5, border: '1px solid', borderColor: 'divider' }}>
                        <Avatar sx={{ width: 64, height: 64, bgcolor: therapist.color, mb: 2 }}>
                          {therapist.name[0]}
                        </Avatar>
                        <Typography fontWeight={800}>{therapist.name}</Typography>
                        <Typography variant="body2" color="text.secondary" mt={0.5}>
                          {therapist.specialty}
                        </Typography>
                        <Stack direction="row" spacing={0.5} alignItems="center" mt={2}>
                          <Star sx={{ color: '#f3b23a', fontSize: 20 }} />
                          <Typography fontWeight={800}>{therapist.rating}</Typography>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>

          <Box sx={{ bgcolor: '#eaf5f2', py: { xs: 7, md: 9 } }}>
            <Container maxWidth="lg">
              <Grid container spacing={3}>
                {steps.map((step, index) => (
                  <Grid item xs={12} md={4} key={step}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.dark' }}>{index + 1}</Avatar>
                      <Typography variant="h6" fontWeight={800}>
                        {step}
                      </Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </Box>

          <Container maxWidth="md" sx={{ py: { xs: 7, md: 9 }, textAlign: 'center' }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 44 } }}>
              Ready to talk to someone?
            </Typography>
            <Typography color="text.secondary" mt={2} lineHeight={1.8}>
              Take the first step with a therapist who understands your goals.
            </Typography>
            <Button size="large" variant="contained" endIcon={<ArrowForward />} sx={{ mt: 4 }}>
              Book a Session
            </Button>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
