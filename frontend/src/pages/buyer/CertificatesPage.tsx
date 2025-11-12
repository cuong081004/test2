import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Alert,
  Button,
  Chip,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import {
  Download,
  Visibility,
  Refresh,
  CardGiftcard,
  CheckCircle,
} from '@mui/icons-material';
import { apiClient } from '../../services/api';
import { Certificate } from '../../types';

export const CertificatesPage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch certificates from API
      const response = await apiClient.get<Certificate[]>('/api/certificates');
      setCertificates(response.data);
    } catch (err: any) {
      console.error('Error loading certificates:', err);
      setError(err.message || 'Failed to load certificates');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setDetailDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDetailDialogOpen(false);
    setSelectedCertificate(null);
  };

  const handleDownloadPDF = async (certificate: Certificate) => {
    try {
      // In a real implementation, this would download the PDF
      window.open(certificate.pdfUrl, '_blank');
    } catch (err) {
      console.error('Error downloading certificate:', err);
      alert('Failed to download certificate');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box mb={4} display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            My Certificates
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View and download your carbon credit certificates
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={loadCertificates}
        >
          Refresh
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Card */}
      <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)' }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2}>
            <CardGiftcard sx={{ fontSize: 60, color: 'white' }} />
            <Box>
              <Typography variant="h3" fontWeight="bold" color="white">
                {certificates.length}
              </Typography>
              <Typography variant="h6" color="rgba(255,255,255,0.9)">
                Total Certificates Issued
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Certificates Grid */}
      {certificates.length === 0 ? (
        <Card>
          <CardContent>
            <Box textAlign="center" py={8}>
              <CardGiftcard sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No certificates yet
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Complete your purchases to receive carbon credit certificates
              </Typography>
              <Button variant="contained" href="/buyer/marketplace">
                Browse Marketplace
              </Button>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {certificates.map((certificate) => (
            <Grid item xs={12} sm={6} md={4} key={certificate.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Certificate Header */}
                  <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                    <CardGiftcard color="primary" sx={{ fontSize: 40 }} />
                    <Chip
                      icon={<CheckCircle />}
                      label="Verified"
                      color="success"
                      size="small"
                    />
                  </Box>

                  {/* Certificate Number */}
                  <Typography variant="overline" color="text.secondary">
                    Certificate No.
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    fontFamily="monospace"
                    gutterBottom
                    sx={{ wordBreak: 'break-all' }}
                  >
                    {certificate.certificateNumber}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  {/* Certificate Details */}
                  <Box mb={2}>
                    <Typography variant="body2" color="text.secondary">
                      Issue Date
                    </Typography>
                    <Typography variant="body1" fontWeight="500">
                      {new Date(certificate.issueDate).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Credit ID
                    </Typography>
                    <Typography
                      variant="body2"
                      fontFamily="monospace"
                      sx={{ wordBreak: 'break-all' }}
                    >
                      {certificate.creditId.slice(0, 16)}...
                    </Typography>
                  </Box>
                </CardContent>

                {/* Actions */}
                <Box sx={{ p: 2, pt: 0 }}>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => handleViewDetails(certificate)}
                      >
                        View
                      </Button>
                    </Grid>
                    <Grid item xs={6}>
                      <Button
                        fullWidth
                        variant="contained"
                        size="small"
                        startIcon={<Download />}
                        onClick={() => handleDownloadPDF(certificate)}
                      >
                        Download
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Certificate Detail Dialog */}
      <Dialog
        open={detailDialogOpen}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={2}>
            <CardGiftcard color="primary" />
            <Typography variant="h6" fontWeight="bold">
              Certificate Details
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedCertificate && (
            <Box>
              {/* Certificate Badge */}
              <Paper
                sx={{
                  p: 3,
                  mb: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)',
                }}
              >
                <CheckCircle sx={{ fontSize: 60, color: 'white', mb: 1 }} />
                <Typography variant="h6" color="white" fontWeight="bold">
                  Verified Carbon Credit Certificate
                </Typography>
              </Paper>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Certificate Number
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    fontFamily="monospace"
                    sx={{ wordBreak: 'break-all' }}
                  >
                    {selectedCertificate.certificateNumber}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Certificate ID
                  </Typography>
                  <Typography variant="body1" fontFamily="monospace">
                    {selectedCertificate.id}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Credit ID
                  </Typography>
                  <Typography variant="body1" fontFamily="monospace">
                    {selectedCertificate.creditId}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    User ID
                  </Typography>
                  <Typography variant="body1" fontFamily="monospace">
                    {selectedCertificate.userId}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Issue Date
                  </Typography>
                  <Typography variant="body1" fontWeight="500">
                    {new Date(selectedCertificate.issueDate).toLocaleString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Certificate Status
                  </Typography>
                  <Chip
                    icon={<CheckCircle />}
                    label="Verified & Valid"
                    color="success"
                  />
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
          {selectedCertificate && (
            <Button
              variant="contained"
              startIcon={<Download />}
              onClick={() => handleDownloadPDF(selectedCertificate)}
            >
              Download PDF
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};