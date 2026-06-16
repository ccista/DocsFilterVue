new Vue({
        el: '#app',  // Указываем, какой элемент на странице нужно "оживить"
        data: {
          jsonData: [],   // полностью объект докторов
          doctorsNames:[],
          loading: true,    // Флаг загрузки
          error: null,       // Сообщение об ошибке
          selectedDoctor: '', // то что в поле ввода докторов по имени  - первый инпут
          selectedSpecialization: '', // то что в поле ввода специализации
          showlist_names: false, // показывать список докторов по имени
          showlist_specialization: false, // показывать список докторов по имени
          clearNamesBtn: false, // кнопка для очистки имени
          clearSpecializeBtn: false, // кнопка очистки специализаций
          doctorsPerPage: 6, // сколько показывать
          visibleDoctors: 6, // текущий лимит
          clinic_list: [
                {
                  "station": "Бауманская",
                  "image": "assets/images/metro/_icon_m_2.png",
                  "distance": "174м"
                },
                {
                  "station": "Октябрьская",
                  "image": "assets/images/metro/_icon_m_4.png",
                  "distance": "163м"
                },
                {
                  "station": "Чертановская",
                  "image": "assets/images/metro/_icon_m_3.png",
                  "distance": "166м"
                },
                {
                  "station": "Беговая",
                  "image": "assets/images/metro/_icon_m_5.png",
                  "distance": "174м"
                },
                {
                  "station": "Щёлковская",
                  "image": "assets/images/metro/_icon_m_2.png",
                  "distance": "330м"
                },
                {
                  "station": "Юго-Западная",
                  "image": "assets/images/metro/_icon_m_7.png",
                  "distance": "330м"
                },
                {
                  "station": "Отрадное",
                  "image": "assets/images/metro/_icon_m_3.png",
                  "distance": "330м"
                }
              ],
          choosedClinic: "Выберите клинику",
          selectedClinic: "",
          showlist_clinic: false,
          clearClinicBtn: false, // кнопка очистки специализаций
          openModalFilter: false,
          receptionType: 'clinic', // clinic | home
          selectedGender: '', // '' | '1' | '2'
          priceMin: '',
          priceMax: '',
          minPriceAll: 0,
          maxPriceAll: 0,
          selectedQualification: '',
          lookAllDocsMobile: false,
          lookAllClinicsMobile: false,
          mobileSpecializationSearch: '',
          selectedAcademicDegree: '',
          selectedFrank: '',
        },
        methods: {
          loadMoreDoctors() {
            this.visibleDoctors += this.doctorsPerPage;
          },
          selectDocByName(doctor){
            console.log(doctor);
            this.selectedDoctor = doctor
            this.showlist_names = false
            this.clearNamesBtn = true
          },
          selectSpecialize(specialization){
            //console.log(specialization); - просто слово (например Рефлекотерапевт)
            this.selectedSpecialization = specialization
            this.showlist_specialization = false
            this.clearSpecializeBtn = true

            this.selectedDoctor = ''
          },
          selectClinic(clinicName) {
              this.choosedClinic = clinicName
              this.selectedClinic = clinicName
              this.showlist_clinic = false
              this.clearClinicBtn = true

              // сброс специализации
              //this.selectedSpecialization = '' - можно сбрасывать специализацию на случай если такойо нет в выбранно клинике
          },
          clearClinic() {
              this.choosedClinic = "Выберите клинику"
              this.selectedClinic = ''
              this.clearClinicBtn = false
          },
          clearDoctorsNames(){ // нажатие на кнопку очистить имена
            this.showlist_names = true
            this.selectedDoctor = ""
            // Vue обновит DOM
            this.$nextTick(() => { /****** Этот код означает: "Подожди, пока Vue обновит DOM, затем найди внутри блока поле ввода и установи на него фокус". *******/
              if (this.$refs.inputBlock) {
                const input = this.$refs.inputBlock.querySelector('input')
                if (input) input.focus()
              }
            })
          },
          clearSpecialize(){
            this.showlist_specialization = true
            this.selectedSpecialization = ""
            // Vue обновит DOM
            this.$nextTick(() => { /****** Этот код означает: "Подожди, пока Vue обновит DOM, затем найди внутри блока поле ввода и установи на него фокус". *******/
              if (this.$refs.specBlock) {
                const input = this.$refs.specBlock.querySelector('input')
                if (input) input.focus()
              }
            })
          },
          handleClickOutside(event) {
            const inputBlock = this.$refs.inputBlock
            if (inputBlock && !inputBlock.contains(event.target)) {
              this.showlist_names = false
            }
            const specBlock = this.$refs.specBlock
            if (specBlock && !specBlock.contains(event.target)) {
              this.showlist_specialization = false
            }
            const clinicBlock = this.$refs.clinicBlock
            if (clinicBlock && !clinicBlock.contains(event.target)) {
              this.showlist_clinic = false
            }
          },
          loadJsonData() {
          	const url = 'jsondocs_key_id.json';
            	fetch(url)
              .then(response => {
              	// Проверяем, успешен ли ответ (статус 200-299)
              	if (!response.ok) {
                  	throw new Error(`HTTP ошибка: ${response.status}`);
              	}
                	return response.json(); // Преобразуем ответ в JSON
              })
              .then(data => {
              	this.jsonData = data.doctors; // Сохраняем данные в свойство data              
              	this.loading = false;
                /******  *******/
                this.$nextTick(() => {
                  this.calcPriceRange();
                });
                /******  *******/
              	console.log('Данные успешно загружены:', data);
                // ✅ Теперь можно работать с данными напрямую
                console.log('Тип данных:', Array.isArray(data) ? 'Массив' : 'Объект');
                
                // Если это массив
                if (Array.isArray(data.doctors)) {
                  console.log('Количество элементов:', data.length);
                  console.log('Первый элемент:', data[0]);
                  console.log('Последний элемент:', data[data.length - 1]);
                }
                
                // Если это объект
                if (typeof data === 'object' && !Array.isArray(data)) {
                  console.log('Ключи объекта:', Object.keys(data));
                  console.log('Значение по ключу:', data.someKey);
                }
                
                // Можно перебирать элементы
                if (Array.isArray(data)) {
                  data.forEach((item, index) => {
                    console.log(`Элемент ${index}:`, item);
                  });
                }
              })
              .catch(err => {
              	this.error = err.message;
              	this.loading = false;
              	console.error('Ошибка загрузки:', err);
              });
          },
          resetAll() {
            this.selectedDoctor = '';
            this.selectedSpecialization = '';
            this.selectedClinic = '';

            this.receptionType = 'clinic';
            this.selectedGender = '';
            this.selectedQualification = '';
            this.selectedAcademicDegree = '';
            this.selectedFrank = '';

            // вернуть диапазон цен к дефолтному
            this.priceMin = this.minPriceAll;
            this.priceMax = this.maxPriceAll;

            this.choosedClinic = 'Выберите клинику';

            this.clearNamesBtn = false;
            this.clearSpecializeBtn = false;
            this.clearClinicBtn = false;

            this.showlist_names = false;
            this.showlist_specialization = false;
            this.showlist_clinic = false;

            this.visibleDoctors = this.doctorsPerPage;
          },
          calcPriceRange() {
            let prices = [];

            this.allDoctors.forEach(doc => {
              if (!doc.prices) return;

              const price =
                Number(doc.prices.d_consultation || doc.prices.d_initial_consultation);

              if (price) prices.push(price);
            });

            if (!prices.length) return;

            this.minPriceAll = Math.min(...prices);
            this.maxPriceAll = Math.max(...prices);

            // автозаполнение инпутов
            this.priceMin = this.minPriceAll;
            this.priceMax = this.maxPriceAll;
          }
      },      
      computed: {
          filteredBaseDoctors() {
              let result = this.allDoctors;

              // 1. Имя
              if (this.selectedDoctor) {
                result = result.filter(doc =>
                  doc.name.toLowerCase().includes(this.selectedDoctor.toLowerCase())
                );
              }

              // 2. Специализация
              if (this.selectedSpecialization) {
                result = result.filter(doc => {
                  const specs =
                    doc.doc_positions?.doctor_positions_titles
                      ?.split(',')
                      .map(s => s.trim()) || [];

                  return specs.some(spec =>
                    spec.toLowerCase().includes(this.selectedSpecialization.toLowerCase())
                  );
                });
              }

              // 3. Клиника
              if (this.selectedClinic) {
                result = result.filter(doc =>
                  doc.doc_clinics?.doc_clinics_info?.some(c =>
                    c.metro === this.selectedClinic
                  )
                );
              }

              // 4. Тип приема
              if (this.receptionType === 'home') {
                result = result.filter(doc => doc.reception_type_home == 1);
              }

              // 5. Пол
              if (this.selectedGender) {
                result = result.filter(doc =>
                  String(doc.gender) === this.selectedGender
                );
              }

              // 6. Квалификационная категория
              if (this.selectedQualification) {
                result = result.filter(doc =>
                  String(doc.fqualific) === this.selectedQualification
                );
              }

              // 7. Ученая степень
              if (this.selectedAcademicDegree) {
                result = result.filter(doc =>
                  doc.academic_degree === this.selectedAcademicDegree
                );
              }

              // 8. Звание
              if (this.selectedFrank) {
                result = result.filter(doc =>
                  doc.frank === this.selectedFrank
                );
              }

              return result;
          },
          allClinics() {          
            return Object.values(this.clinic_list); // перевели в массив
          },        
          allDoctors() {          
            return Object.values(this.jsonData); // перевели в массив
          },
          filteredDoctors() {
              let result = this.filteredBaseDoctors;

              // цена
              if (this.priceMin !== '' || this.priceMax !== '') {
                result = result.filter(doc => {
                  const priceRaw =
                    doc.prices?.d_consultation ||
                    doc.prices?.d_initial_consultation;

                  const price = priceRaw ? Number(priceRaw) : null;

                  if (price === null || Number.isNaN(price)) return true;

                  if (this.priceMin !== '' && price < this.priceMin) return false;
                  if (this.priceMax !== '' && price > this.priceMax) return false;

                  return true;
                });
              }

              return result.slice(0, this.visibleDoctors);
            },
          filteredSpecializations() {
             if (!this.selectedSpecialization) {
                return this.uniqueSpecializations;
              }

              return this.uniqueSpecializations.filter(spec =>
                spec.name.toLowerCase().includes(this.selectedSpecialization.toLowerCase())
              );
          },
          uniqueClinics() {
            const clinics = this.allDoctors.flatMap(doctor => {
              if (!doctor.doc_clinics?.doc_clinics_info) return [];

              return doctor.doc_clinics.doc_clinics_info.map(c => c.metro);
            });

            return [...new Set(clinics)];
          },
          mergedClinics() {
            // если выбрана специализация → показываем с количеством
            if (this.selectedSpecialization) {
              return this.clinicsWithCounts;
            }

            // иначе — старое поведение
            return this.uniqueClinics.map(clinicName => {
              const found = this.clinic_list.find(c => c.station === clinicName);

              return {
                name: clinicName,
                image: found?.image || null,
                distance: found?.distance || null
              };
            });
          },
          // отдельно для выпадающего списка
          filteredNames() {
            return this.filteredBaseDoctors.map(doc => doc.name);
          },
          uniqueSpecializations() {
            let doctors = this.allDoctors;

            // фильтр по клинике (как сделали ранее)
            if (this.selectedClinic) {
              doctors = doctors.filter(doctor => {
                if (!doctor.doc_clinics?.doc_clinics_info) return false;

                return doctor.doc_clinics.doc_clinics_info.some(clinic =>
                  clinic.metro === this.selectedClinic
                );
              });
            }

            const map = {};

            doctors.forEach(doctor => {
              const titles = doctor.doc_positions?.doctor_positions_titles;
              if (!titles) return;

              titles.split(',').map(s => s.trim()).forEach(spec => {
                if (!map[spec]) {
                  map[spec] = 0;
                }
                map[spec]++;
              });
            });

            // превращаем в массив
            return Object.entries(map).map(([name, count]) => ({
              name,
              count
            }));
          },
          clinicsWithCounts() {
            let doctors = this.allDoctors;

            // ✅ фильтр по специализации
            if (this.selectedSpecialization) {
              doctors = doctors.filter(doc => {
                const specs = doc.doc_positions?.doctor_positions_titles
                  ?.split(',')
                  .map(s => s.trim()) || [];

                return specs.some(spec =>
                  spec.toLowerCase().includes(this.selectedSpecialization.toLowerCase())
                );
              });
            }

            const map = {};

            doctors.forEach(doctor => {
              if (!doctor.doc_clinics?.doc_clinics_info) return;

              doctor.doc_clinics.doc_clinics_info.forEach(clinic => {
                const name = clinic.metro;

                if (!map[name]) {
                  map[name] = 0;
                }

                map[name]++;
              });
            });

            // превращаем в массив + добавляем данные из clinic_list
            return Object.entries(map).map(([name, count]) => {
              const found = this.clinic_list.find(c => c.station === name);

              return {
                name,
                count,
                image: found?.image || null,
                distance: found?.distance || null
              };
            });
          },
          totalDoctorsCount() {
            return this.filteredBaseDoctors.length;
          },
          selectedFiltersCount() {
            let count = 1;

            if (this.selectedDoctor) count++;
            if (this.selectedSpecialization) count++;
            if (this.selectedClinic) count++;

            // если "В клинике" считается значением по умолчанию,
            // то учитываем только "На дому"
            if (this.receptionType === 'home') count++;

            if (this.selectedGender) count++;
            if (this.selectedQualification) count++;
            if (this.selectedAcademicDegree) count++;
            if (this.selectedFrank) count++;

            return count;
          },
          hasActiveFilters() {
            return (
              !!this.selectedDoctor ||
              !!this.selectedSpecialization ||
              !!this.selectedClinic ||
              this.receptionType === 'home' ||
              !!this.selectedGender ||
              !!this.selectedQualification ||
              !!this.selectedAcademicDegree ||
              !!this.selectedFrank ||
              this.priceMin !== this.minPriceAll ||
              this.priceMax !== this.maxPriceAll
            );
          },
          mobileSpecializations() {
            let specs = [...this.uniqueSpecializations];

            // если выбрана специализация —
            // поднимаем её наверх
            if (this.selectedSpecialization) {
              const selected = specs.find(
                s => s.name === this.selectedSpecialization
              );

              specs = specs.filter(
                s => s.name !== this.selectedSpecialization
              );

              if (selected) {
                specs.unshift(selected);
              }
            }

            // показываем только первые 10
            return specs.slice(0, 10);
          },
          filteredMobileSpecializations() {
            const search = this.mobileSpecializationSearch.trim().toLowerCase();

            if (!search) {
              return this.uniqueSpecializations;
            }

            return this.uniqueSpecializations.filter(spec =>
              spec.name.toLowerCase().includes(search)
            );
          },
          selectedClinicData() {
            if (!this.selectedClinic) {
              return {
                name: '',
                image: '',
                distance: ''
              };
            }

            const clinic = this.mergedClinics.find(
              c => c.name === this.selectedClinic
            );

            return clinic || {
              name: this.selectedClinic,
              image: '',
              distance: ''
            };
          }
      },
      watch: {
        selectedDoctor(newVal) { // смотрим есть что-то в инпуте имен докторов для показа Очистить кнопки или нет
          this.clearNamesBtn = newVal.length > 0
          this.visibleDoctors = this.doctorsPerPage;
        },
        selectedSpecialization(newVal) { // смотрим есть что-то в инпуте специализаций для показа Очистить кнопки или нет
          this.clearSpecializeBtn = newVal.length > 0
          this.visibleDoctors = this.doctorsPerPage;
        },
        selectedClinic() {
          this.visibleDoctors = this.doctorsPerPage;
        },
        selectedAcademicDegree() {
          this.visibleDoctors = this.doctorsPerPage;
        },
        selectedFrank() {
          this.visibleDoctors = this.doctorsPerPage;
        }
      },
      mounted() {
          this.loadJsonData();        
          // Добавляем обработчик клика на весь документ
          document.addEventListener('click', this.handleClickOutside)
        },   
      beforeDestroy() {
        // Удаляем обработчик при уничтожении компонента
        document.removeEventListener('click', this.handleClickOutside)
      },
  });
  
