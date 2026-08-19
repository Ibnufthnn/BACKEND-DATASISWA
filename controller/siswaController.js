const pool = require('../config/db');

module.exports = {
  // READ ALL
  getAll: async (req, res, next) => {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM siswa ORDER BY id DESC'
      );
      res.json(rows);
    } catch (err) {
      next(err);
    }
  },

  // READ by ID
  getById: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [rows] = await pool.execute(
        'SELECT * FROM siswa WHERE id = ?',
        [id]
      );
      if (rows.length === 0) {
        return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
      }
      res.json(rows[0]);
    } catch (err) {
      next(err);
    }
  },

  // CREATE (protected)
  create: async (req, res, next) => {
    try {
      const { kode_siswa, nama_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa } = req.body;
      const userId = req.user ? req.user.id : null;

      const [result] = await pool.execute(
        'INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa, userId) VALUES (?, ?, ?, ?, ?, ?)',
        [
          kode_siswa,
          nama_siswa,
          alamat_siswa || null,
          tanggal_siswa || null,
          jurusan_siswa || null,
          userId
        ]
      );

      res.status(201).json({
        id: result.insertId,
        kode_siswa,
        nama_siswa,
        alamat_siswa: alamat_siswa || null,
        tanggal_siswa: tanggal_siswa || null,
        jurusan_siswa: jurusan_siswa || null
      });
    } catch (err) {
      // Handle duplicate kode_siswa error (MySQL error code 1062)
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'kode_siswa sudah terdaftar' });
      }
      next(err);
    }
  },

  // UPDATE (protected)
  update: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const { kode_siswa, nama_siswa, alamat_siswa, tanggal_siswa, jurusan_siswa } = req.body;

      const fields = [];
      const values = [];

      if (kode_siswa !== undefined) { fields.push('kode_siswa = ?'); values.push(kode_siswa); }
      if (nama_siswa !== undefined) { fields.push('nama_siswa = ?'); values.push(nama_siswa); }
      if (alamat_siswa !== undefined) { fields.push('alamat_siswa = ?'); values.push(alamat_siswa); }
      if (tanggal_siswa !== undefined) { fields.push('tanggal_siswa = ?'); values.push(tanggal_siswa); }
      if (jurusan_siswa !== undefined) { fields.push('jurusan_siswa = ?'); values.push(jurusan_siswa); }

      if (fields.length === 0) {
        return res.status(400).json({ message: 'Tidak ada data yang diperbarui' });
      }

      values.push(id);
      const sql = `UPDATE siswa SET ${fields.join(', ')} WHERE id = ?`;
      const [result] = await pool.execute(sql, values);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
      }

      res.json({ message: 'Data siswa berhasil diperbarui' });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'kode_siswa sudah terdaftar' });
      }
      next(err);
    }
  },

  // DELETE (protected)
  remove: async (req, res, next) => {
    try {
      const id = parseInt(req.params.id, 10);
      const [result] = await pool.execute('DELETE FROM siswa WHERE id = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Data siswa tidak ditemukan' });
      }
      res.json({ message: 'Data siswa berhasil dihapus' });
    } catch (err) {
      next(err);
    }
  }
};
