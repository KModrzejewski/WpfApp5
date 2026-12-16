using System.Windows;

namespace WpfApp5
{
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void Dodaj_Click(object sender, RoutedEventArgs e)
        {
            string tytul = txtTytul.Text.Trim();

            if (!string.IsNullOrEmpty(tytul) && data.SelectedDate != null)
            {
                lista.Items.Add(tytul + " - " + data.SelectedDate.Value.ToShortDateString());

                txtTytul.Clear();
                data.SelectedDate = null;
            }
            else
            {
                MessageBox.Show("Wpisz tytuł i wybierz termin!", "Brak danych", MessageBoxButton.OK, MessageBoxImage.Warning);
            }
        }
    }
}