module.exports = {
validateCategoryCreate: (req, res, next) => {
    const {name} = req.body;
    const errors = [];
    if(!name || typeof name !== 'string' || name.trim().length < 2){
       errors.push('name wajib (minimal 2 karakter)');
    }
    if(errors.length) return res.status(400).json({errors});
    next();
},

validateCategoryUpdate: (req, res, next) => {
const {name} = req.body;
    const errors = [];
    if(!name || typeof name !== 'string' || name.trim().length < 2){
       errors.push('name wajib (minimal 2 karakter)');
    }
    if(errors.length) return res.status(400).json({errors});
    next();
},

validateSiswaCreate: (req, res, next) => {
    const { kode_siswa, nama_siswa } = req.body;
    const errors = [];
    if (!kode_siswa || typeof kode_siswa !== 'string' || kode_siswa.trim().length < 1) {
        errors.push('kode_siswa wajib diisi');
    }
    if (!nama_siswa || typeof nama_siswa !== 'string' || nama_siswa.trim().length < 1) {
        errors.push('nama_siswa wajib diisi');
    }
    if (errors.length) return res.status(400).json({ errors });
    next();
},

validateSiswaUpdate: (req, res, next) => {
    const { kode_siswa, nama_siswa } = req.body;
    const errors = [];
    if (kode_siswa !== undefined && (typeof kode_siswa !== 'string' || kode_siswa.trim().length < 1)) {
        errors.push('Jika disertakan, kode_siswa tidak boleh kosong');
    }
    if (nama_siswa !== undefined && (typeof nama_siswa !== 'string' || nama_siswa.trim().length < 1)) {
        errors.push('Jika disertakan, nama_siswa tidak boleh kosong');
    }
    if (errors.length) return res.status(400).json({ errors });
    next();
    }
};
